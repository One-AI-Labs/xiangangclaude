const names = {
  home: ["首页", "Home"],
  plans: ["产品方案", "Plans"],
  account: ["账号服务", "Accounts"],
  node: ["岘港节点", "Node"],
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
  '<a class="brand" href="#home"><img src="/logo.svg" alt=""><span>Da Nang <b>Nexus</b></span></a>';
const navlink = (r, current) =>
  "<a " +
  (current === r ? 'aria-current="page"' : "") +
  ' href="#' +
  r +
  '">' +
  tx(...names[r]) +
  "</a>";
const action = (r, label, primary = false, icon = "arrow") =>
  '<a class="siteButton ' +
  (primary ? "primary" : "") +
  '" href="#' +
  r +
  '">' +
  label +
  ic(icon) +
  "</a>";
const eyebrow = (t) => '<div class="eyebrow"><i></i>' + t + "</div>";
const features = [
  [
    "box",
    "实体独享部署",
    "Dedicated hardware",
    "按租期分配独立实体设备，整机资源由你独享。",
    "A physical machine reserved for you throughout your lease.",
    "plans",
  ],
  [
    "shield",
    "独立使用环境",
    "Private environment",
    "专属桌面与独立账号，为项目划清使用边界。",
    "A dedicated desktop and account for your project.",
    "account",
  ],
  [
    "globe",
    "岘港本地节点",
    "Da Nang node",
    "设备落地越南岘港，通过远程桌面连接本地环境。",
    "Connect remotely to equipment hosted in Da Nang.",
    "node",
  ],
  [
    "layers",
    "按需组合方案",
    "Flexible setup",
    "从个人工位到多机协作，按需求组合设备与服务。",
    "Choose the right devices and services for your team.",
    "plans",
  ],
];
function homepage() {
  return (
    '<section class="hero"><div class="scene"></div><div class="heroInner"><div class="heroCopy">' +
    eyebrow("DA NANG · VIETNAM") +
    "<h1>" +
    tx(
      "越南岘港，<br><em>独享出海工位。</em>",
      "Your workstation<br><em>in Da Nang.</em>",
    ) +
    '</h1><p class="subtitle">' +
    tx(
      "A dedicated offshore workstation in Da Nang, Vietnam.",
      "越南岘港，独享出海工位。",
    ) +
    '</p><p class="intro">' +
    tx(
      '设备部署在岘港机房，租期内整机由你独享。<br class="desktopBreak">从自己的电脑远程接入，按需选配 Claude 账号。',
      "Rent a dedicated machine in Da Nang. Connect from your own computer and add a Claude account if needed.",
    ) +
    '</p><div class="actions">' +
    action("plans", tx("配置我的工位", "Configure my workstation"), true) +
    action("contact", tx("联系顾问", "Contact an advisor"), false, "external") +
    '</div></div><div class="maptag"><span class="dot"></span> DA NANG NODE</div></div><div class="heroFoot"><span>' +
    ic("pin") +
    "16.05° N &nbsp; 108.20° E</span><span>SERVER ROOM <i></i> " +
    tx("室内机房示意", "ILLUSTRATIVE VIEW") +
    '</span></div></section>' + window.homePlanComparison(english) + '<section class="overview shell">' +
    eyebrow("SERVICE OVERVIEW") +
    '<div class="sectiontop"><h2>' +
    tx("一站式出海服务", "Your offshore setup") +
    '</h2><a href="#delivery">' +
    tx("了解交付流程", "View delivery process") +
    ic("arrow") +
    '</a></div><div class="featuregrid">' +
    features
      .map(
        ([icon, z, e, desc, de, r]) =>
          '<a class="feature" href="#' +
          r +
          '"><span class="tileicon">' +
          ic(icon) +
          "</span><h3>" +
          tx(z, e) +
          "</h3><small>" +
          tx(e, z) +
          "</small><p>" +
          tx(desc, de) +
          "</p></a>",
      )
      .join("") +
    '</div></section><section class="lower nodeShow shell"><figure><img loading="lazy" src="/rack.webp" alt="' +
    tx("机房设备示意", "Illustrative equipment rack") +
    '"><figcaption>' +
    tx("机房场景示意", "Illustrative facility scene") +
    "</figcaption></figure><div>" +
    eyebrow("DA NANG NODE") +
    "<h2>" +
    tx("连接岘港的实体工位", "Connect to Da Nang") +
    "</h2><p>" +
    tx(
      "从设备选配到首次连接，了解你的工位如何交付。",
      "From hardware selection to your first remote session.",
    ) +
    "</p>" +
    action("node", tx("查看节点", "Explore the node"), false, "external") +
    '</div></section><section class="lower shell"><div><h2>' +
    tx("为你的项目配置工位", "Configure your workstation") +
    '</h2></div><div class="actions">' +
    action("contact", tx("立即咨询", "Get in touch"), true) +
    action("contact?interest=partnership", tx("商务合作", "Partnerships")) +
    "</div></section>"
  );
}
function draw() {
  const route =
    location.hash.slice(1).split("?")[0] ||
    location.pathname.split("/")[1] ||
    "home";
  document.documentElement.lang = english ? "en" : "zh-CN";
  let top = ["home", "plans", "account", "node", "delivery", "faq", "about"];
  document.querySelector("#header").innerHTML =
    '<div class="navinner">' +
    brand() +
    '<nav id="desktopNav">' +
    top.map((r) => navlink(r, route)).join("") +
    '</nav><div class="navtools"><button id="lang" aria-label="' +
    tx("Switch to English", "切换为中文") +
    '">' +
    ic("globe") +
    " " +
    tx("EN", "中文") +
    "</button>" +
    action("contact", tx("立即咨询", "Contact"), true, "external") +
    '<button id="menu" aria-label="' +
    tx("导航菜单", "Navigation menu") +
    '" aria-expanded="false">' +
    ic("menu") +
    "</button></div></div>";
  document.querySelector("#menu").onclick = (e) => {
    let open = document.querySelector("#desktopNav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  };
  document.querySelector("#lang").onclick = () => {
    english = !english;
    localStorage.setItem("nexusLanguage", english ? "en" : "zh");
    draw();
  };
  if (route === "home" || !names[route])
    document.querySelector("#content").innerHTML = homepage();
  else window.renderPage(route, english);
  document.title =
    (names[route] ? tx(...names[route]) : "Home") + " · Da Nang Nexus";
  document.querySelector("#footer").innerHTML =
    '<div class="shell footinner">' +
    brand() +
    "<nav>" +
    ["about", "contact", "developer", "client", "privacy", "terms", "cookies"]
      .map((r) => navlink(r, route))
      .join("") +
    "</nav></div>";
  document.querySelector("#mobileTabs").innerHTML = [
    "home",
    "plans",
    "developer",
    "client",
  ]
    .map(
      (r, i) =>
        '<a href="#' +
        r +
        '" ' +
        (r === route ? 'aria-current="page"' : "") +
        ">" +
        ic(["home", "grid", "code", "user"][i]) +
        tx(...names[r]) +
        "</a>",
    )
    .join("");
}
window.addEventListener("hashchange", () => {
  draw();
  window.scrollTo(0, 0);
});
draw();
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#content").focus();
});
