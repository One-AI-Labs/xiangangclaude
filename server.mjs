import http from 'node:http';
import { createReadStream } from 'node:fs';
import { link, mkdir, readFile, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import { randomUUID, createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const leadDir = path.resolve(process.env.LEAD_DIR || path.join(root, '.data/leads'));
const publicOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : '';
export const retentionDays = Number(process.env.LEAD_RETENTION_DAYS || 30);
if (!Number.isInteger(retentionDays) || retentionDays < 1) throw Error('LEAD_RETENTION_DAYS must be a positive integer');
export const config = JSON.parse(await readFile(path.join(root, 'config.json'), 'utf8'));
export const routes = {
  '/': ['海外实机租赁与设备托管', '提供马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀的海外实机租赁与设备托管服务，可选 Claude 专属账号和远程接入。'],
  '/invest': ['设备投资合作', '了解马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀实体设备投资、机房托管、成本及合作流程。'],
  '/plans': ['方案与定价', '组合设备与订阅档位，估算预算并申请方案报价。'],
  '/account': ['账号服务', '了解专属账号的适配场景、使用资格与交付方式。'],
  '/node': ['五地机房', '了解马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀节点的设备部署、网络与租期支持。'],
  '/delivery': ['交付流程', '查看从选方案、人工核单到首次远程连接的六个步骤。'],
  '/faq': ['常见问题', '查找租期、续租、费用、远程桌面与账户说明。'],
  '/about': ['关于我们', '了解 爱老师 的服务理念与业务范围。'],
  '/contact': ['联系入驻', '提交咨询、合作、渠道代理或设备批量采购需求。'],
  '/developer': ['开发者接入', '查看接入资料与后续开放规划。'],
  '/download':['远程桌面客户端','按操作系统查看远程桌面客户端接入指引。'],
  '/client': ['客户中心', '了解客户中心开放规划与当前联络方式。'],
  '/privacy': ['隐私说明', '了解咨询线索的信息收集、使用与保存方式。'],
  '/cookies': ['Cookie 与统计说明', '了解网站的语言偏好保存方式、浏览统计和隐私选项。'],
  '/terms': ['服务说明', '了解本平台的服务范围与商务确认流程。']
};
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.avif':'image/avif','.ico':'image/x-icon','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4'};
const escapeHtml = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const send = (res,status,body,type='application/json; charset=utf-8') => {
  res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store'});
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
};
function fail(status, message) { throw Object.assign(new Error(message), {status}); }
function field(value,max,required=true) {
  if (!required && value == null) return '';
  if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) fail(422,'invalid_fields');
  return value.trim();
}
function choice(value, options) {
  if (!options.includes(value)) fail(422,'invalid_fields');
  return value;
}
function normalize(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.consent !== true) fail(422,'consent_required');
  const channel = choice(data.channel,['email','wechat','telegram']);
  const contact = field(data.contact,160);
  if (channel === 'email' && !/^\S+@[^\s@]+\.[^\s@]+$/.test(contact)) fail(422,'invalid_contact');
  const quantity = data.quantity ?? data.plan?.quantity ?? 1;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) fail(422,'invalid_quantity');
  const source = field(data.source ?? 'contact',80);
  return {name:field(data.name,80),channel,contact,source,
    region:data.region===undefined ? null : choice(data.region,['my','vn-hcm','vn','vn-hp','us']),
    interest:field(data.interest ?? data.intent,100),
    device:choice(data.device ?? data.plan?.device ?? 'base',['base','advanced']),
    tier:choice(data.tier ?? data.plan?.tier ?? 'none',['none','pro','max','ultra']),
    quantity,message:field(data.message,3000,false),consent:true};
}
export async function saveLead(req,res) {
  if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host && req.headers.origin !== publicOrigin) fail(403,'invalid_origin');
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') fail(415,'json_required');
  let data = req.body;
  if (data === undefined) {
    const parts = [];
    let bytes = 0;
    for await (const chunk of req) {
      bytes += chunk.length;
      if (bytes > 16384) fail(413,'request_too_large');
      parts.push(chunk);
    }
    data = Buffer.concat(parts).toString();
  }
  if (Buffer.byteLength(typeof data === 'string' ? data : JSON.stringify(data)) > 16384) fail(413,'request_too_large');
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch { fail(400,'invalid_json'); }
  }
  const lead = normalize(data);
  const key = data.requestId || randomUUID();
  if (typeof key !== 'string' || !/^[A-Za-z0-9_-]{8,100}$/.test(key)) fail(422,'invalid_request_id');
  const digest = createHash('sha256').update(key).digest('hex');
  const record = {id:randomUUID(),createdAt:new Date().toISOString(),...lead};
  if (process.env.VERCEL) return saveHostedLead(res,digest,record,lead);
  const target = path.join(leadDir,digest+'.json');
  const temporary = path.join(leadDir,randomUUID()+'.tmp');
  await writeFile(temporary,JSON.stringify(record)+'\n',{flag:'wx',mode:0o600});
  try {
    await link(temporary,target);
    send(res,201,{ok:true,id:record.id});
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const old = JSON.parse(await readFile(target,'utf8'));
    if (Object.keys(lead).some(k => old[k] !== lead[k])) fail(409,'request_id_conflict');
    send(res,200,{ok:true,id:old.id});
  } finally { await unlink(temporary); }
}
async function saveHostedLead(res,digest,record,lead) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) fail(503,'lead_storage_unavailable');
  async function command(args) {
    const response = await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(8000)});
    if (!response.ok) fail(503,'lead_storage_unavailable');
    const result = await response.json();
    if (result.error) fail(503,'lead_storage_unavailable');
    return result.result;
  }
  const key = 'nexus:lead:'+digest;
  if (await command(['SET',key,JSON.stringify(record),'NX','EX',retentionDays*86400]) === 'OK') {
    return send(res,201,{ok:true,id:record.id});
  }
  const prior = JSON.parse(await command(['GET',key]));
  if (!prior) fail(503,'lead_storage_unavailable');
  if (Object.keys(lead).some(k=>prior[k]!==lead[k])) fail(409,'request_id_conflict');
  send(res,200,{ok:true,id:prior.id});
}
async function expireLeads() {
  const threshold = Date.now()-retentionDays*86400000;
  const files = await readdir(leadDir);
  for (const file of files.filter(f => /^[0-9a-f-]+\.(json|tmp)$/.test(f))) {
    const p = path.join(leadDir,file);
    try { if ((await stat(p)).mtimeMs < threshold) await unlink(p); }
    catch (e) { if(e.code !== 'ENOENT') throw e; }
  }
}
export async function renderPage(route) {
  let html = await readFile(path.join(root,'index.html'),'utf8');
  const [title,desc] = routes[route];
  const fullTitle = route === '/' ? '爱老师 · ' + title : title + ' · 爱老师';
  const image = process.env.SHARE_IMAGE_PATH || '/rack.webp';
  const social = [
    '<title>'+fullTitle+'</title>',
    '<meta name="description" content="'+desc+'">',
    '<meta property="og:title" content="'+fullTitle+'">',
    '<meta property="og:description" content="'+desc+'">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="爱老师">',
    '<meta property="og:locale" content="zh_CN">',
    '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',name:fullTitle,description:desc,inLanguage:'zh-CN',...(publicOrigin?{url:publicOrigin+route}:{})})+'</script>'
  ];
  if(publicOrigin) {
    social.push('<link rel="canonical" href="'+escapeHtml(publicOrigin+route)+'">','<meta property="og:url" content="'+escapeHtml(publicOrigin+route)+'">');
    if(image) social.push('<meta property="og:image" content="'+escapeHtml(new URL(image,publicOrigin).href)+'">');
  }
  html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,'').replace(/<meta\s+name=["']description["'][^>]*>/ig,'').replace('</head>',social.join('\n')+'\n</head>');
  return html;
}
const server = http.createServer(async(req,res) => {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options','SAMEORIGIN');
  try {
    const url = new URL(req.url,'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === '/api/leads' && req.method === 'POST') return await saveLead(req,res);
    if (!['GET','HEAD'].includes(req.method)) return send(res,405,{ok:false,error:'method_not_allowed'});
    if (pathname === '/api/config') return send(res,200,{...config,retentionDays});
    if (pathname === '/robots.txt') return send(res,200,'User-agent: *\nDisallow: /api/\n'+(publicOrigin?'Sitemap: '+publicOrigin+'/sitemap.xml\n':''),'text/plain');
    if (pathname === '/sitemap.xml') {
      const origin = publicOrigin || 'http://127.0.0.1:'+server.address().port;
      return send(res,200,'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(routes).map(r=>'<url><loc>'+escapeHtml(origin+r)+'</loc></url>').join('')+'</urlset>','application/xml');
    }
    const route = pathname.replace(/\/$/,'') || '/';
    if (route !== pathname && Object.hasOwn(routes,route)) {
      res.writeHead(308,{Location:route+url.search}); return res.end();
    }
    if (route === '/index.html' || Object.hasOwn(routes,route)) return send(res,200,await renderPage(route === '/index.html'?'/':route),'text/html; charset=utf-8');
    const ext = path.extname(pathname);
    if (!Object.hasOwn(types,ext) || pathname.split('/').some(s=>s.startsWith('.')) || pathname.includes('\\')) return send(res,404,{ok:false,error:'not_found'});
    const target = path.resolve(root,'.'+pathname);
    if (!target.startsWith(root+path.sep) || target === leadDir || target.startsWith(leadDir+path.sep)) return send(res,404,{ok:false,error:'not_found'});
    const file = await stat(target);
    if (!file.isFile()) return send(res,404,{ok:false,error:'not_found'});
    res.writeHead(200,{'Content-Type':types[ext],'Content-Length':file.size,'Cache-Control':'public, max-age=0, must-revalidate'});
    if(req.method === 'HEAD') return res.end();
    createReadStream(target).on('error',()=>res.destroy()).pipe(res);
  } catch (e) {
    const status = e.status || (e.code === 'ENOENT'?404:500);
    if (status === 500) console.error('Request handling failed',e.code || e.name);
    if (!res.headersSent) send(res,status,{ok:false,error:e.status?e.message:status===404?'not_found':'server_error'});
  }
});
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
await mkdir(leadDir,{recursive:true,mode:0o700});
await expireLeads();
setInterval(()=>expireLeads().catch(()=>console.error('Retention cleanup failed')),3600000).unref();
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
server.listen(port,host,()=>console.log('爱老师 listening at http://'+host+':'+server.address().port));
}
