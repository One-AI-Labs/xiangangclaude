import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import { config, retentionDays, routes, renderPage } from '../server.mjs';

const out = 'dist';
await mkdir(out, {recursive:true});
for (const file of ['app.js','facilities.js','facilities.css','motion.js','pages.js','metrics.js','style.css','pages.css','brand.jpg','computers.jpg','mini.jpg','land.js','globe.js','rack.webp','hero.webp']) {
  await copyFile(file, out+'/'+file);
}
for (const route of Object.keys(routes)) {
  const name = route === '/' ? '/index' : route;
  await writeFile(out+name+'.html', await renderPage(route));
}
await writeFile(out+'/site-config.json', JSON.stringify({...config,retentionDays}));
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const origin = process.env.SITE_URL || (domain && 'https://'+domain);
await writeFile(out+'/robots.txt','User-agent: *\nDisallow: /api/\n'+(origin?'Sitemap: '+new URL('/sitemap.xml',origin).href+'\n':''));
if (origin) {
  const urls = Object.keys(routes).map(route=>'<url><loc>'+new URL(route,origin).href+'</loc></url>');
  await writeFile(out+'/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>');
}
