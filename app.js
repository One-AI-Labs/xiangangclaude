const names = {
  invest: ["设备投资", "Invest"],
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
  '<a class="brand" href="#home"><img src="/brand.jpg" alt="爱老师 · 离岸算力远程数字环境服务商"></a>';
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
function homepage() {
  return `<section class="showcase shell">
    <div class="intro-copy">
      <h1>${tx("在岘港租一台<br>自己的电脑","Rent a dedicated<br>computer in Da Nang")}</h1>
      <p>${tx("电脑放在越南岘港的机房里。你用自己的电脑远程登录，租期内整台机器只供你使用。","Your computer stays in our Da Nang facility. Connect from your own desktop and have the machine to yourself for the entire lease.")}</p>
      <div class="actions">${action("plans",tx("查看机型和月租","View rental plans"),true)}
        <a href="#invest">${tx("我想投资设备","Invest in hardware")}</a>
      </div>
    </div>
    <figure><img fetchpriority="high" src="/computers.jpg" alt="${tx("银色桌面电脑的正面和背面","Front and rear views of a compact computer")}"><figcaption>${tx("设备示意图","Illustrative hardware")}</figcaption></figure>
  </section>
  ${window.homePlanComparison(english)}
  <section class="shell visit">
    <figure><img loading="lazy" src="/rack.webp" alt="${tx("机架上的电脑","Computers mounted in racks")}"><figcaption>${tx("室内机房示意","Illustrative facility")}</figcaption></figure>
    <div><h2>${tx("租好后，怎么用？","How do I get connected?")}</h2>
    <p>${tx("顾问会发给你连接资料和操作指引。第一次打开远程桌面时，你可以核对机型、内存和租期。","Your advisor sends connection details and instructions. Check the model, memory and lease dates the first time you sign in.")}</p>
    <p>${tx("已有 Claude 账号，可以直接用自己的。需要订阅时，再和顾问确认档位和费用。","You can use your own Claude account. If you need a subscription, ask your advisor about plans and fees.")}</p>
    <nav><a href="#node">${tx("岘港机房","Facility")}</a><a href="#delivery">${tx("交付流程","Delivery")}</a><a href="#account">${tx("账号服务","Accounts")}</a></nav></div>
  </section>
  <section class="shell closing"><h2>${tx("团队租用与合作","Team rentals and partnerships")}</h2>${action("contact?interest=bulk",tx("多台租用询价","Request a quote"),true)}<a href="#contact?interest=partnership">${tx("商务合作","Partnerships")}</a></section>`;
}
function draw() {
  const route =
    location.hash.slice(1).split("?")[0] ||
    location.pathname.split("/")[1] ||
    "home";
  document.body.dataset.route = route;
  document.documentElement.lang = english ? "en" : "zh-CN";
  let top = ["home", "plans", "invest", "account", "node", "delivery", "faq"];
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
  else {
    window.renderPage(route, english);
  }
  document.title =
    (names[route] ? tx(...names[route]) : "Home") + " · 爱老师";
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
    "invest",
    "contact",
  ]
    .map(
      (r, i) =>
        '<a href="#' +
        r +
        '" ' +
        (r === route ? 'aria-current="page"' : "") +
        ">" +
        ic(["home", "grid", "layers", "user"][i]) +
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
