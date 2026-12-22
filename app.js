const names = {
  invest: ["设备投资", "Invest"],
  home: ["首页", "Home"],
  plans: ["产品方案", "Plans"],
  account: ["账号服务", "Accounts"],
  node: ["机房分布", "Facilities"],
  download: ["客户端", "Client"],
  delivery: ["交付流程", "Delivery"],
  faq: ["常见问题", "FAQ"],
  about: ["关于我们", "About"],
  contact: ["联系入驻", "Contact"],
  developer: ["开发者", "Developers"],
  client: ["客户中心", "Client centre"],
  privacy: ["隐私政策", "Privacy"],
  terms: ["服务条款", "Terms"],
  cookies: ["Cookie 与统计", "Cookies & analytics"],
};
let english = localStorage.getItem("nexusLanguage") === "en";
const tx = (zh, en) => (english ? en : zh);
const shapes = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  pin: '<path d="M19 10c0 6-7 11-7 11S5 16 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  device:
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20h10m-5-4v4"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M3 7l9 5v10"/>',
  shield:
    '<path d="M12 2c3 2 6 3 9 3v6c0 6-5 9-9 11-4-2-9-5-9-11V5c3 0 6-1 9-3Z"/><path d="m8 12 3 3 5-6"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-9 10 9 5 9-5M3 18l9 5 9-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  home: '<path d="m2 11 10-9 10 9M5 9v12h14V9"/>',
};
const ic = (name) =>
  '<svg aria-hidden="true" class="ni" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
  shapes[name] +
  "</svg>";
const brand = () =>
  '<a class="brand" href="#home"><img src="/brand.jpg" alt="爱老师 · 离岸算力远程数字环境服务商"></a>';
const navlink = (r, current) =>
  "<a " +
  (current === r ? 'aria-current="page"' : "") +
  ' href="#' +
  r +
  '">' +
  tx(...names[r]) +
  "</a>";
Object.assign(shapes, {
  moon: '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  prev: '<path d="m15 5-7 7 7 7"/>',
  pause: '<path d="M9 6v12m6-12v12" stroke-width="4"/>',
  play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
  expand: '<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  reset:
    '<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',
});
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const link = (id, zh, en, kind = "more") =>
  `<a class="${kind}" href="#${id}">${tx(zh, en)}${kind === "more" ? ic("next") : ""}</a>`;
const tabs = (id, labels) =>
  `<div class="switch" id="${id}">${labels.map((item, i) => `<button aria-pressed="${!i}">${item}</button>`).join("")}</div>`;
const title = (first, second = "") =>
  `<h2 class="display">${first} <span>${second}</span></h2>`;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let investor = false,
  dispose = () => {};
function hero() {
  return `<div class="ribbon">${tx("已有 Claude 账号？可以只租设备。", "Already have a Claude account? Rent hardware only.")} ${link("account", "了解账号服务", "Account options")}</div>
 <section id="overview"><div class="shell">
 ${tabs("roles", [ic("device") + tx("租用海外实机", "Rent a computer"), ic("layers") + tx("投资设备", "Invest in hardware")])}
 <div id="hero-copy" aria-live="polite"></div>
 <div class="hero-stage"><div><img class="hero-mini" src="/mini.jpg" fetchpriority="high" alt="${tx("银色桌面主机正面示意图", "Illustrative front view of a compact desktop")}" width="900" height="300"></div></div>
 <div id="hero-actions"></div>
 <aside class="spotlight">${ic("layers")}<div><b>${tx("想投资海外设备？", "Interested in hardware investment?")}</b><p>${tx("了解购机预算、机房费用和租金分配方式。", "Review hardware costs, hosting and rent sharing.")}</p></div>${link("host-earn", "测算设备收益", "Estimate earnings", "pill green")}</aside>
 </div></section>`;
}
function roleContent(i, models) {
  investor = !!i;
  $("#overview").classList.toggle("hosting", investor);
  const cities = sites.map(shortSiteName);
  const eyebrow = investor
    ? tx("爱老师 · 设备投资合作", "爱老师 · Hardware investment")
    : `<span>爱老师 · ${cities.slice(0, 2).join(" / ")}</span><span>${cities.slice(2).join(" / ")}</span>`;
  $("#hero-copy").innerHTML =
    `<p class="eyebrow">${eyebrow}</p>
 <h1>${investor ? tx("出资购机，海外出租", "Fund a rental computer overseas") : tx("海外实机，整机独享", "Your own computer overseas")}</h1>`;
  $("#hero-actions").innerHTML = investor
    ? `<p>${tx("你出资购机，我们负责上架和日常运维。", "You fund the hardware. We handle setup and operations.")}</p><div class="pair">${link("host-earn", "测算设备收益", "Estimate earnings", "pill green")}${link("invest", "查看合作条款", "Investment terms")}</div><small>${tx("设备有空置和折旧风险，费用与分账按合同约定。", "Vacancy and depreciation affect returns. Costs and rent shares depend on your agreement.")}</small>`
    : `<p>${tx("接入当地网络，可选 Claude 专属账号", "Local connectivity with optional Claude access")}</p><div class="pair">${link("store", "立即选购", "Configure", "pill")}${link("fleet", "查看全球机位", "Explore locations")}</div><small>${tx("单台参考月租", "Indicative rent")} <b data-rate="base">${models[0].rate}${tx(" / 月", " / mo")}</b> ${tx("起，订阅费另计。", "and up. Subscriptions extra.")}</small>`;
}
function highlights(models) {
  const cards = [
    [
      tx("海外实机 · 两款可选", "Five locations · Two models"),
      tx("选一台电脑，\n租期内整机独享。", "One computer,\nall yours."),
      tx(
        "从写作查资料到日常编译，按项目需要选机型。每台电脑独立交付，租期按月计算。",
        "Choose hardware for research, writing or development. Each computer is assigned to one customer.",
      ),
      [
        tx("五地机房", "Five sites"),
        tx("独享设备", "Dedicated"),
        tx("按月租用", "Monthly"),
      ],
      `<div class="chips">${models.map((m, i) => `<a class="chip" href="#plans?device=${m.id}"><small>${i ? "ADVANCED" : "BASE"}</small><strong>${m.name}</strong><span data-rate="${m.id}">${m.rate}${tx(" / 月", " / mo")}</span></a>`).join("")}</div>`,
    ],
    [
      tx("海外机房 · 现场运维", "Facilities · On-site support"),
      tx(
        "设备在海外，\n桌面就在手边。",
        "Hosted overseas.\nRight on your desk.",
      ),
      tx(
        "电脑放在海外室内机房，通过当地网络接入。你在自己的电脑上操作，现场维护交给机房团队。",
        "Connect to a physical workstation on the local network. The on-site team handles hardware maintenance.",
      ),
      [tx("本地网络", "Local network"), tx("现场维护", "On-site care")],
      `<figure><img src="/rack.webp" alt="${tx("机架上的电脑", "Computers in racks")}" draggable="false"><figcaption>${tx("室内机房示意", "Illustrative facility")}</figcaption></figure>`,
    ],
    [
      tx("交付 · 远程接入", "Delivery · Remote access"),
      tx("第一次登录，\n逐项验收。", "Check the details\non first login."),
      tx(
        "按顾问发来的指引连接远程桌面，核对机型、内存和租期。需要协助时，凭订单号联系顾问。",
        "Follow your advisor’s instructions to connect and confirm the model, memory and rental period.",
      ),
      [tx("连接指引", "Setup guide"), tx("订单核对", "Order check")],
      '<div class="model-photo advanced"></div>',
    ],
    [
      tx("账号服务 · 按需选配", "Accounts · Optional"),
      tx(
        "用自己的账号，\n或搭配 Claude。",
        "Bring your account\nor add Claude.",
      ),
      tx(
        "已有订阅可以只租设备。需要新账号时，顾问会在下单前核对订阅费用和使用资格。",
        "Rent just the computer or ask your advisor about subscription eligibility and pricing.",
      ),
      ["Pro", "Max 5×", "Ultra"],
      `<div class="sample-window"><span>● ● ●</span><b>${tx("远程桌面", "Remote desktop")}</b><p>${tx("账号服务", "Account service")}<strong>Claude</strong></p><p>${tx("机房地区", "Location")}<strong id="sample-site"></strong></p></div>`,
    ],
  ];
  return `<section id="highlights" class="band"><div class="shell split">${title(tx("服务亮点", "Highlights"))}${link("isolation", "了解实机架构", "Explore the hardware")}</div>
 <div class="showcase shell" role="region" aria-label="${tx("服务亮点轮播", "Highlights carousel")}">
 <div class="reel" tabindex="0">
 ${cards.map(([k, h, p, labels, visual], i) => `<article class="scene" ${i ? "hidden" : ""}><div class="slide-copy"><span>${k}</span><h3>${h}</h3><p>${p}</p><div class="tags">${labels.map((t) => `<span>${t}</span>`).join("")}</div></div>${visual}</article>`).join("")}
 <button id="prev" aria-label="${tx("上一张", "Previous")}">${ic("prev")}</button><button id="next" aria-label="${tx("下一张", "Next")}">${ic("next")}</button>
 </div>
 <div class="controls"><button id="auto"></button><div class="dots">${cards.map(([name], i) => `<button aria-current="${!i}" aria-label="${i + 1} · ${name}"><span><i></i></span></button>`).join("")}</div></div></div></section>`;
}

const hardware = () => [
  [
    tx("供电", "Power"),
    tx("机房供电与维护", "Power and maintenance"),
    tx(
      "设备留在所选机房。遇到异常，提供订单号、故障时间和提示信息，由顾问协调现场检查。",
      "Report the order number, time and error message so your advisor can coordinate an on-site inspection.",
    ),
  ],
  [
    tx("网络", "Network"),
    tx("从本地连接海外机房", "Connect to your facility"),
    tx(
      "电脑接入机房当地网络。接入方式和带宽需求在下单前核对，首次连接时检查实际体验。",
      "The computer uses a local network. Discuss bandwidth and access requirements in advance and check the connection at handover.",
    ),
  ],
  [
    tx("桌面", "Desktop"),
    tx("远程操作独享桌面", "A dedicated desktop"),
    tx(
      "收到连接资料后，在自己的电脑上打开远程桌面。租期内，这台实体设备只供你使用。",
      "Use the access guide to open your remote desktop. The whole computer is yours for the rental period.",
    ),
  ],
];
const scenarios = () => [
  [
    tx("开发调试", "Development"),
    tx("日常编译与多项目测试", "Build and test multiple projects"),
    tx(
      "高阶机型适合同时跑多个项目。告诉顾问你使用的开发工具、内存需求和计划租期。",
      "Consider the advanced model for multiple projects. Share your tools, memory needs and timing.",
    ),
    "plans?device=advanced",
    tx("配置高阶机型", "Configure advanced"),
  ],
  [
    tx("写作研究", "Writing"),
    tx("查资料、写作和整理文档", "Research and writing"),
    tx(
      "可以从基础机型开始。已有 Claude 账号可直接使用，需要新订阅时可咨询 Pro 档。",
      "Start with the base model. Use an existing account or ask about a Pro subscription.",
    ),
    "plans?device=base",
    tx("配置基础机型", "Configure base"),
  ],
  [
    tx("团队租用", "Team rentals"),
    tx("给团队分别安排设备", "Individual machines for your team"),
    tx(
      "按成员的工作量选择机型，列出设备数量、交付时间和订阅需求，交给顾问一起核价。",
      "Specify the hardware mix, quantity, start dates and subscription needs for a team quote.",
    ),
    "contact?interest=bulk",
    tx("咨询批量租用", "Request a team quote"),
  ],
];
function detail(item) {
  return `<h3>${item[1]}</h3><p>${item[2]}</p>${item[3] ? link(item[3], item[4], item[4]) : link("delivery", "了解交付流程", "See delivery steps")}`;
}
function explore({ models, tiers }) {
  return `<section id="isolation" class="band shell"><div class="split">${title(tx("实机架构", "Hardware"), tx("从机房到桌面", "From rack to desktop"))}</div>
 <div class="hardware"><div class="rear-stage"><div class="rear model-photo advanced">${hardware()
   .map(
     ([name], i) =>
       `<button aria-label="${name}" aria-pressed="${!i}">+</button>`,
   )
   .join("")}</div></div>
 <div>${tabs(
   "ports",
   hardware().map((x) => x[0]),
 )}<div class="explain" aria-live="polite"></div></div></div>
 </section><section id="workflows" class="band soft"><div class="shell"><div class="split">${title(tx("使用场景", "Workflows"))}${tabs(
   "tasks",
   scenarios().map((x) => x[0]),
 )}</div>
 <div class="work"><div class="explain" aria-live="polite"></div><div class="desktop"><div><i></i><i></i><i></i><button id="replay">${tx("重放", "Replay")}</button><button id="example-copy">${tx("复制示例", "Copy sample")}</button></div><pre></pre></div></div></div></section>
 <section id="compare" class="band shell"><div class="split">${title(tx("方案对比", "Compare plans"))}${tabs("compare-by", [tx("设备月租", "Hardware"), tx("账号服务", "Accounts")])}</div>
 <div id="compare-panels"><div id="compare-devices"><div class="compare">${models.map((m) => `<article><div class="model-photo ${m.id}"></div><h3>${m.name}</h3><p>${m.description}</p><b data-rate="${m.id}">${m.rate}${tx(" / 月", " / mo")}</b>${link("plans?device=" + m.id, "选这款", "Configure")}</article>`).join("")}</div>
 <p class="fine">${tx("以上为单台设备参考月租。图片仅作示意，芯片、内存和存储规格以报价单为准。", "Indicative monthly rental per computer. Images are illustrative. Check specifications in your quote.")}</p></div>
 <div id="compare-accounts" hidden>${tiers.map((t) => `<article><b>${t.name}</b><p>${t.description}</p>${link("plans?tier=" + t.id, "选这档", "Choose")}</article>`).join("")}
 <p class="fine">${tx("订阅费用、资格与额度请在下单前向顾问确认。", "Confirm subscription fees, eligibility and quotas with your advisor.")}</p></div></div></section>`;
}
function rentalSupport() {
  const items = [
    [
      "box",
      tx("首次交付", "First connection"),
      tx(
        "拿到设备后，按清单核对配置和连接状态。",
        "Check hardware and connectivity at handover.",
      ),
      tx(
        "核对机房、机型和起租日期，再按交付指引连接远程桌面。首次登录时，检查系统配置和网络，确认能正常断开和重新连接。",
        "Check your location, model and start date. Follow the handover guide to connect, verify the system and network, then disconnect and reconnect.",
      ),
      link("delivery", "查看交付流程", "Delivery guide"),
    ],
    [
      "clock",
      tx("续租与调整", "Renewals"),
      tx(
        "租期快到了，提前确认续租或变更机位。",
        "Confirm your renewal or request a different setup before expiry.",
      ),
      tx(
        "告诉顾问当前机位、续租时长和需要调整的配置。更换机房或机型前，请先确认可用时间、费用和文件迁移安排。",
        "Give your advisor your current site, renewal period and desired changes. Confirm timing, fees and data transfer before switching facilities or hardware.",
      ),
      link("contact", "咨询续租", "Ask about renewal"),
    ],
    [
      "device",
      tx("连接与报修", "Connection issues"),
      tx(
        "远程桌面连不上？先排查网络和客户端。",
        "Check your network and desktop client if a connection fails.",
      ),
      tx(
        "先确认本地网络可用，再按交付指引核对连接信息。仍无法连接时，向顾问提供机位编号、故障时间和报错截图，请遮挡密码及验证码。",
        "Check your network and connection details. If the problem persists, share the device ID, time and a screenshot with your advisor. Hide passwords and verification codes.",
      ),
      link("download", "查看客户端指引", "Client guide"),
    ],
    [
      "shield",
      tx("退租与数据", "End of rental"),
      tx(
        "到期前备份文件，退出账号并核对交接。",
        "Back up files and sign out before handing back your computer.",
      ),
      tx(
        "请在租期结束前完成备份并验证文件可用，退出个人账号，撤销设备授权。提前向顾问确认访问截止时间和数据清理安排。",
        "Verify your backup, sign out of personal accounts and revoke device access. Confirm the access cutoff and data removal arrangements with your advisor in advance.",
      ),
      link("terms", "查看服务说明", "Service terms"),
    ],
  ];
  return `<section class="support band shell"><div class="split">${title(tx("交付与售后", "Delivery and support"), tx("从开通到退租", "Throughout your rental"))}${link("contact?interest=bulk", "咨询团队租用", "Get a team quote")}</div>
 <div class="services">${items
   .map(
     (
       [icon, name, brief, detail, action],
       i,
     ) => `<button class="service" data-delay="${i * 70}" aria-haspopup="dialog" aria-controls="service-${i}">${ic(icon)}<strong>${name}</strong><span>${brief}</span><b aria-hidden="true">+</b></button>
 <dialog id="service-${i}" aria-labelledby="service-title-${i}"><div><form method="dialog"><button autofocus aria-label="${tx("关闭", "Close")}">×</button></form>${ic(icon)}<h3 id="service-title-${i}">${name}</h3><p>${detail}</p>${action}</div></dialog>`,
   )
   .join("")}</div></section>`;
}
function homepage(modules) {
  return (
    hero() +
    highlights(modules.models) +
    fleet() +
    fund(modules) +
    explore(modules) +
    `<section id="store" class="band soft"><div class="shell store-title"><div><span class="section-label">${tx("在线选购", "Configure online")}</span>${title(tx("选购你的实机", "Choose a computer"), tx("按月租用", "Monthly rentals"))}</div><button id="share-plan">${tx("复制当前配置链接", "Copy configuration link")}</button></div>
<div class="shell order-steps">${[tx("选择机房与机型", "Choose a site and hardware"), tx("核对档期与报价", "Confirm availability and quote"), tx("领取资料，远程接入", "Receive access instructions")].map((item, i) => `<div><b>STEP 0${i + 1}</b>${item}</div>`).join("")}</div><div class="nx-page">${modules.store}</div></section>
 ${rentalSupport()}
 <section class="band" id="questions"><div class="shell split">${title(tx("常见问题", "Frequently asked questions"))}${link("delivery", "查看完整交付流程", "Delivery guide")}</div><div class="nx-page">${modules.faq}</div></section>`
  );
}
function bindSwitch(id, onChange, initial = 0) {
  let selected = -1;
  const move = movingPill($("#" + id), pageSignal);
  const buttons = $$("#" + id + " button");
  function select(i) {
    if (selected === i) return;
    const first = selected < 0;
    selected = i;
    buttons.forEach((b, n) => b.setAttribute("aria-pressed", i === n));
    move(first);
    onChange(i, first);
  }
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  select(initial);
  return select;
}
function bindReel(signal) {
  const wrap = $(".showcase"),
    reel = $(".reel"),
    slides = $$(".scene"),
    dots = $$(".dots button"),
    play = $("#auto");
  const period = 6800;
  let current = 0,
    displayed = 0,
    playing = !reduced.matches,
    hover = false,
    focused = false,
    timer,
    fill,
    leaving = false,
    entry;
  const running = () => playing && !hover && !focused && !document.hidden;
  function paint() {
    clearTimeout(timer);
    fill?.cancel();
    play.innerHTML = ic(playing ? "pause" : "play");
    play.setAttribute(
      "aria-label",
      playing
        ? tx("暂停自动轮播", "Pause autoplay")
        : tx("播放自动轮播", "Resume autoplay"),
    );
    dots.forEach((b, i) => b.setAttribute("aria-current", i === current));
    const bar = dots[current].querySelector("i");
    const auto = running();
    if (!reduced.matches)
      fill = bar.animate(
        [
          { transform: "scaleX(0)" },
          { transform: `scaleX(${auto ? 1 : 0.35})` },
        ],
        {
          duration: auto ? period : 250,
          easing: auto ? "linear" : "ease-out",
          fill: "forwards",
        },
      );
    if (auto) timer = setTimeout(() => select(current + 1), period);
  }
  function enter() {
    if (signal.aborted) return;
    slides[displayed].hidden = true;
    displayed = current;
    const slide = slides[displayed];
    slide.hidden = false;
    leaving = false;
    entry = rise(slide, 12, 0.992, 520);
    slide
      .querySelectorAll(".chip")
      .forEach((chip, i) => rise(chip, 24, 0.94, 650, 80 + i * 90));
  }
  function select(i) {
    const index = (i + slides.length) % slides.length;
    if (index === current) return;
    current = index;
    reel.classList.toggle("night", !!(current % 2));
    paint();
    if (leaving) return;
    if (reduced.matches) {
      enter();
      return;
    }
    leaving = true;
    const slide = slides[displayed],
      style = getComputedStyle(slide);
    const start = { transform: style.transform, opacity: style.opacity };
    entry?.cancel();
    const exit = animateUI(
      slide,
      [start, { opacity: 0, transform: "translateY(-10px) scale(.995)" }],
      520,
    );
    exit.effect.updateTiming({ fill: "both" });
    exit.onfinish = () => {
      exit.cancel();
      enter();
    };
  }
  $$(".chip").forEach((n) => bindTilt(n, signal));
  wrap.onmouseenter = () => {
    if (matchMedia("(hover:hover)").matches) {
      hover = true;
      paint();
    }
  };
  wrap.onmouseleave = () => {
    hover = false;
    paint();
  };
  wrap.addEventListener("focusin", (e) => {
    focused = e.target.matches(":focus-visible");
    paint();
  });
  wrap.addEventListener("focusout", (e) => {
    if (!wrap.contains(e.relatedTarget)) {
      focused = false;
      paint();
    }
  });
  wrap.onkeydown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    select(current + step);
    if (dots.includes(e.target)) dots[current].focus();
  };
  let start;
  reel.onpointerdown = (e) => {
    if (e.button !== 0 || e.target.closest("button,a")) return;
    start = [e.clientX, e.clientY];
    reel.setPointerCapture(e.pointerId);
  };
  reel.onpointerup = (e) => {
    if (!start) return;
    const dx = e.clientX - start[0],
      dy = e.clientY - start[1];
    start = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4))
      select(current - Math.sign(dx));
  };
  reel.onpointercancel = () => (start = null);
  $("#prev").onclick = () => select(current - 1);
  $("#next").onclick = () => select(current + 1);
  play.onclick = () => {
    playing = !playing;
    focused = false;
    paint();
  };
  dots.forEach((b, i) => (b.onclick = () => select(i)));
  document.addEventListener("visibilitychange", paint, { signal });
  reduced.addEventListener(
    "change",
    () => {
      playing = !reduced.matches;
      paint();
    },
    { signal },
  );
  signal.addEventListener("abort", () => {
    clearTimeout(timer);
    fill?.cancel();
  });
  paint();
}

let pageSignal;

function bindHome(modules, signal) {
  const changeComparison = makeTransition(
    [$("#compare-panels")],
    340,
    { opacity: 0, transform: "translateY(-10px)" },
    (i) => {
      $("#compare-accounts").hidden = !i;
      $("#compare-devices").hidden = !!i;
      const panel = i ? $("#compare-accounts") : $("#compare-devices");
      return [
        rise(panel, 14, 1, 340),
        ...[...panel.querySelectorAll("article")].map((a, index) =>
          rise(a, 10, 1, 320, index * 50),
        ),
      ];
    },
  );
  bindSwitch("compare-by", changeComparison);
  modules.bindPlans();
  $$(".service").forEach((button) => {
    const dialog = document.getElementById(
      button.getAttribute("aria-controls"),
    );
    button.onclick = () => {
      dialog.showModal();
      rise(dialog, 12, 0.97, 220);
    };
    dialog.onclick = (e) => {
      if (e.target === dialog || e.target.closest("a")) dialog.close();
    };
  });
  const changeRole = makeTransition(
    [$("#hero-copy"), $("#hero-actions")],
    240,
    {
      opacity: 0,
      filter: "blur(7px)",
      transform: "translateY(-7px) scale(.99)",
    },
    (i) => {
      roleContent(i, modules.models);
      enterHero();
    },
  );
  bindSwitch("roles", changeRole, Number(investor));
  rise($("#roles"), 8, 1, 550, 0, 6);
  rise($(".hero-mini"), 28, 0.94, 950, 140);
  bindReel(signal);
  bindFacilities(modules, signal);
  const ports = hardware(),
    tasks = scenarios();
  const choose = bindSwitch("ports", (i) => {
    $(".hardware .explain").innerHTML = detail(ports[i]);
    rise($(".hardware .explain"), 6, 1, 220);
    $$(".rear button").forEach((b, n) =>
      b.setAttribute("aria-pressed", i === n),
    );
  });
  for (const selector of [".rear button", "#ports button"]) {
    $$(selector).forEach((b, i) => {
      b.onclick = b.onfocus = () => choose(i);
      b.onpointerenter = (e) => {
        if (e.pointerType === "mouse") choose(i);
      };
    });
  }
  let sample = "";
  const example = $(".desktop pre");
  let typing;
  function replay() {
    clearTimeout(typing);
    if (reduced.matches) {
      example.textContent = sample;
      return;
    }
    const [line, ...lines] = sample.split("\n");
    const command = document.createTextNode("");
    example.replaceChildren(command);
    let index = 0;
    function type() {
      command.textContent = line.slice(0, ++index);
      typing =
        index < line.length
          ? setTimeout(type, 22)
          : setTimeout(appendLine, 260);
    }
    function appendLine() {
      if (lines[0] === "") {
        lines.shift();
        example.append("\n");
      }
      const row = document.createElement("span");
      row.textContent = lines.shift();
      example.append("\n", row);
      animateUI(
        row,
        [
          { opacity: 0, transform: "translateX(-6px)" },
          { opacity: 1, transform: "none" },
        ],
        240,
      );
      if (lines.length) typing = setTimeout(appendLine, 360);
    }
    type();
  }
  $("#replay").onclick = replay;
  signal.addEventListener("abort", () => clearTimeout(typing));
  $("#example-copy").onclick = async (e) => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(sample);
      button.textContent = tx("已复制", "Copied");
    } catch {
      window.prompt(tx("复制示例", "Copy sample"), sample);
    }
  };
  const changeTask = makeTransition(
    [$(".work")],
    440,
    { opacity: 0, transform: "translateY(-8px)", filter: "blur(6px)" },
    (i) => {
      $(".work .explain").innerHTML = detail(tasks[i]);
      sample = [
        "$ npm run build\n\n   ✓  build\n   ✓  tests passed\n\n$ _",
        tx(
          "项目笔记\n\n01   整理访谈记录\n02   核对引用来源\n03   起草研究报告",
          "Project notes\n\n01   Organize interviews\n02   Check sources\n03   Draft report",
        ),
        tx(
          "设备分配\n\n01   产品设计    基础机型\n02   工程开发    高阶机型\n03   测试验收    高阶机型",
          "Device plan\n\n01   Design     Base\n02   Dev        Advanced\n03   QA         Advanced",
        ),
      ][i];
      example.textContent = sample;
      $("#example-copy").textContent = tx("复制示例", "Copy sample");
      replay();
      return [rise($(".work"), 12, 1, 440, 0, 8)];
    },
  );
  bindSwitch("tasks", changeTask);
  const preview = new IntersectionObserver(
    (entries) => {
      if (!signal.aborted && entries[0].isIntersecting) {
        $("#replay").click();
        preview.disconnect();
      }
    },
    { threshold: 0.35 },
  );
  preview.observe($(".desktop"));
  signal.addEventListener("abort", () => preview.disconnect());
}
const sections = {
  overview: ["概览", "Overview"],
  highlights: ["亮点", "Highlights"],
  fleet: ["机位分布", "Locations"],
  isolation: ["架构", "Hardware"],
  store: ["选购", "Store"],
  download: ["客户端", "Client"],
  compare: ["方案对比", "Compare"],
};
const routeIds = [
  "overview",
  "highlights",
  "fleet",
  "host-earn",
  "isolation",
  "workflows",
  "compare",
  "store",
  "questions",
];
function navigation(route) {
  $("#header").innerHTML = `<div class="navinner">${brand()}
 <nav id="desktopNav">${Object.entries(sections)
   .map(
     ([id, title]) =>
       `<a href="#${id}" ${id === route ? 'aria-current="page"' : ""}>${tx(...title)}</a>`,
   )
   .join(
     "",
   )}<a class="mobile" href="#invest">${tx("设备投资", "Investment")}</a><a class="mobile" href="#client">${tx("客户中心", "Client centre")}</a></nav>
 <div class="navtools"><button id="lang" aria-label="${tx("Switch to English", "切换为中文")}">${ic("globe")}${tx("EN", "中文")}</button>
 <button id="theme"></button>
 ${link("client", "客户中心", "Client centre", "client")}
 <div class="partner">${link("host-earn", "设备投资", "Invest", "invest-link")}
 <div class="popover"><b>${tx("投资海外设备", "Invest overseas")}</b><p>${tx("采购前先确认设备归属、运维费用与租金分配。", "Check ownership, costs and rent sharing before purchase.")}</p>${link("invest", "合作条款", "Terms")} ${link("contact?interest=investment", "咨询合作", "Get in touch")}</div></div>
 ${link("contact", "联系顾问", "Contact", "pill")}
 <button id="menu" aria-controls="desktopNav" aria-label="${tx("导航菜单", "Menu")}" aria-expanded="false">${ic("menu")}</button></div></div>`;
  $("#menu").onclick = () =>
    $("#menu").setAttribute(
      "aria-expanded",
      $("#desktopNav").classList.toggle("open"),
    );
  $("#lang").onclick = () => {
    english = !english;
    localStorage.setItem("nexusLanguage", english ? "en" : "zh");
    draw();
  };
  function theme(dark) {
    document.documentElement.classList.toggle("dark", dark);
    $("#theme").innerHTML = ic(dark ? "sun" : "moon");
    $("#theme").setAttribute(
      "aria-label",
      dark ? tx("浅色模式", "Light mode") : tx("深色模式", "Dark mode"),
    );
  }
  theme(localStorage.getItem("appearance") === "dark");
  $("#theme").onclick = () => {
    const dark = !document.documentElement.classList.contains("dark");
    theme(dark);
    localStorage.setItem("appearance", dark ? "dark" : "light");
  };
  $("#footer").innerHTML = `<div class="shell footinner">${brand()}${[
    ["plans", "account", "node", "delivery", "faq"],
    ["invest", "contact", "developer", "client", "about"],
    ["privacy", "terms", "cookies"],
  ]
    .map(
      (group) => `<nav>${group.map((r) => navlink(r, route)).join("")}</nav>`,
    )
    .join("")}</div>`;
}
function closeMenu() {
  $("#desktopNav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
}
function current() {
  return (
    (location.hash === "#fund"
      ? "host-earn"
      : location.hash.slice(1).split("?")[0]) ||
    location.pathname.split("/")[1] ||
    "home"
  );
}
function draw() {
  dispose();
  const controller = new AbortController();
  pageSignal = controller.signal;
  dispose = () => controller.abort();
  const id = current(),
    route = Object.hasOwn(names, id) ? id : "home";
  document.body.dataset.route = route;
  document.documentElement.lang = english ? "en" : "zh-CN";
  navigation(route);
  if (route === "home") {
    const modules = window.homeModules(english);
    $("#content").innerHTML = homepage(modules);
    document.title = tx(
      "爱老师 · 海外实机租赁与设备托管",
      "爱老师 · Overseas computer rentals and equipment hosting",
    );
    $("meta[name=description]").content = tx(
      "提供马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀的海外实机租赁与设备托管服务，可选 Claude 专属账号和远程接入。",
      "Computer rentals and equipment hosting in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong and Austin, with optional Claude accounts and remote access.",
    );
    bindHome(modules, controller.signal);
    const anchors = routeIds.map((id) => document.getElementById(id));
    function spy() {
      const active =
        anchors.filter((el) => el.getBoundingClientRect().top <= 160).at(-1)
          ?.id || "overview";
      $$("#desktopNav a").forEach((el) => {
        if (
          el.hash ===
          "#" +
            (active === "workflows"
              ? "isolation"
              : active === "questions"
                ? "store"
                : active)
        )
          el.setAttribute("aria-current", "location");
        else el.removeAttribute("aria-current");
      });
      $(".partner").classList.toggle("active", active === "host-earn");
    }
    window.addEventListener("scroll", spy, {
      passive: true,
      signal: controller.signal,
    });
    spy();
  } else window.renderPage(route, english);
  if ($(".nx-config")) bindShowroom();
  if (route === "download")
    bindSwitch("systems", (i) => {
      $$(".platform-instructions").forEach((el, j) => {
        el.hidden = i !== j;
        if (i === j) rise(el, 10, 1, 340);
      });
    });
  bindScrollMotion(controller.signal);
}
function follow() {
  const id = current();
  if (id === "overview") {
    window.scrollTo({
      top: 0,
      behavior: reduced.matches ? "instant" : "smooth",
    });
    return;
  }
  if (routeIds.includes(id))
    document
      .getElementById(id)
      .scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth" });
  else window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!e.target.closest("#menu")) closeMenu();
  if (link?.matches(".partner a")) link.blur();
  if (link?.classList.contains("skip")) {
    e.preventDefault();
    $("#content").focus();
    return;
  }
  if (!link?.hash || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const id = link.hash.slice(1);
  if (routeIds.includes(id) && document.body.dataset.route === "home") {
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    follow();
  } else if (link.hash === location.hash) follow();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
window.addEventListener("hashchange", () => {
  if (!(document.body.dataset.route === "home" && routeIds.includes(current())))
    draw();
  follow();
});
draw();
if (routeIds.includes(current())) follow();
