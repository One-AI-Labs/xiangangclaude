// Coordinates represent cities, not precise facility addresses.
const sites = [
  {
    id: "my",
    flag: "🇲🇾",
    name: ["马来西亚吉隆坡", "Kuala Lumpur, Malaysia"],
    map: ["吉隆坡", "Kuala Lumpur"],
    point: [101.69, 3.14],
    timeZone: "Asia/Kuala_Lumpur",
    area: ["东南亚 · 马来西亚", "Southeast Asia · Malaysia"],
    text: [
      "吉隆坡机房提供实机租赁与设备托管。可向顾问确认可用机型、网络和交付时间。",
      "Ask about computer rentals and hosting in Kuala Lumpur, including models, connectivity and setup dates.",
    ],
  },
  {
    id: "vn-hcm",
    flag: "🇻🇳",
    name: ["越南胡志明", "Ho Chi Minh City, Vietnam"],
    map: ["胡志明", "Ho Chi Minh City"],
    point: [106.63, 10.82],
    timeZone: "Asia/Ho_Chi_Minh",
    area: ["东南亚 · 越南南部", "Southeast Asia · Southern Vietnam"],
    text: [
      "位于越南南部的胡志明市。可咨询实机月租、设备托管和远程接入安排。",
      "Ask about monthly rentals, hosting and remote access in Ho Chi Minh City, southern Vietnam.",
    ],
  },
  {
    id: "vn",
    flag: "🇻🇳",
    name: ["越南岘港", "Da Nang, Vietnam"],
    map: ["岘港", "Da Nang"],
    point: [108.2, 16.05],
    timeZone: "Asia/Ho_Chi_Minh",
    area: ["东南亚 · 越南中部", "Southeast Asia · Central Vietnam"],
    text: [
      "位于越南中部的岘港市。实体电脑部署在室内机房，可按月租用或洽谈购机托管。",
      "Dedicated computers in Da Nang, central Vietnam. Ask about monthly rentals or investment.",
    ],
  },
  {
    id: "vn-hp",
    flag: "🇻🇳",
    name: ["越南海防", "Hai Phong, Vietnam"],
    map: ["海防", "Hai Phong"],
    point: [106.69, 20.86],
    timeZone: "Asia/Ho_Chi_Minh",
    area: ["东南亚 · 越南北部", "Southeast Asia · Northern Vietnam"],
    text: [
      "位于越南北部的海防市。可咨询机位档期、设备配置和托管费用。",
      "Ask about availability, hardware options and hosting fees in Hai Phong, northern Vietnam.",
    ],
  },
  {
    id: "us",
    timeZone: "America/Chicago",
    flag: "🇺🇸",
    name: ["美国奥斯汀", "Austin, USA"],
    map: ["奥斯汀", "Austin"],
    point: [-97.74, 30.27],
    area: ["北美 · 美国得克萨斯州", "North America · Texas, USA"],
    text: [
      "位于美国得克萨斯州奥斯汀市。可咨询北美机位、设备规格和团队交付安排。",
      "Austin, Texas. Ask about North American availability, hardware options and team onboarding.",
    ],
  },
];
const siteName = (s) => tx(...s.name);
const shortSiteName = (s) => tx(s.name[0], s.map[1]);
const siteButtonLabel = (s) => s.flag + " " + shortSiteName(s);
const siteLabel = (s) => s.flag + " " + siteName(s);
const siteById = (id) => sites.find((s) => s.id === id);
function locationControls(id) {
  return `<div id="${id}" class="region-options">${sites.map((s) => `<button type="button" data-site="${s.id}">${siteButtonLabel(s)}</button>`).join("")}</div>`;
}
function fleet() {
  return `<section id="fleet" class="band"><div class="shell">
 <div class="split"><div><span class="section-label">${tx("海外机房", "Global facilities")}</span>${title(tx("全球机位分布", "Global locations"), tx("五地可选", "Five locations"))}</div>
 <div class="kpis"><span><b>${sites.length}</b>${tx("机房", "Sites")}</span><span><b>2</b>${tx("机型", "Models")}</span><span><b>1:1</b>${tx("整机独享", "Dedicated")}</span></div></div>
 <div class="map-row">${tabs("regions", [ic("globe") + tx("全球总览", "Overview"), ...sites.map(siteButtonLabel)])}
 ${tabs("views", [tx("地图", "Map"), tx("室内机房", "Facility")])}</div>
 <div class="world">
 <canvas aria-label="${tx("可拖动地图，标注马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀", "Draggable globe of Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong and Austin")}"></canvas>
 <div class="place" aria-live="polite"></div>
 <div class="tools"><button id="wheel" aria-pressed="false">${tx("滚轮缩放", "Wheel zoom")}</button><input id="magnify" type="range" aria-label="${tx("缩放级别", "Zoom level")}" min="0.75" max="3" step="0.01" value="1">
 ${[
   ["minus", "−", "缩小", "Zoom out"],
   ["plus", "+", "放大", "Zoom in"],
   ["reset", ic("reset"), "重新定位", "Recenter"],
   ["expand", ic("expand"), "切换全屏", "Toggle fullscreen"],
 ]
   .map(
     ([id, icon, zh, en]) =>
       `<button id="${id}" aria-label="${tx(zh, en)}">${icon}</button>`,
   )
   .join("")}</div>
 <small>${tx("室内机房示意", "Illustrative facility")}</small></div>
 <div class="bay"><div><b id="bay-site"></b><span>${tx("可咨询月租和设备托管，机型与档期需提前确认。", "Ask about rentals and hosting. Confirm models and availability in advance.")}</span></div>${link("contact?interest=consultation", "咨询机位", "Check availability")}</div>
 <div class="fleet-action"><div>${ic("layers")}<span>${tx("计划购机出租？先选机房，测算每月租金和成本。", "Considering an investment? Choose a site and model rental income and costs.")}</span></div>${link("host-earn", "测算设备收益", "Estimate earnings")}</div>
 <div class="site-times"><div><span class="section-label">${ic("clock")}${tx("当地时间", "Local time")}</span><h3>${tx("五地机房时差", "Compare local times")}</h3><p>${tx("安排远程交付时，请与顾问确认当地日期和时间。", "Confirm the local date and time when scheduling setup.")}</p></div>
 <div class="clock-list"><div><span>${tx("机房地区", "Location")}</span><span>${tx("当地时间 · 每分钟更新", "Local time · Updated every minute")}</span></div>${sites.map((s) => `<button data-site="${s.id}"><span>${siteLabel(s)}</span><span class="local-time"></span></button>`).join("")}</div>
 </div>
 </div></section>`;
}
const assumptions = {};
function fund({ models }) {
  const benefits = [
    [
      "layers",
      "设备归属与采购",
      "Hardware and ownership",
      "采购前确认机型、单价和产权，按设备序列号验收。",
      "Agree on the model, price and ownership. Verify serial numbers at handover.",
    ],
    [
      "shield",
      "机房上架与运维",
      "Hosting and operations",
      "由机房安排上架、网络接入和现场维护，提前约定空置期间的费用。",
      "The facility handles installation, networking and support. Agree on idle costs up front.",
    ],
    [
      "box",
      "租金分配与退出",
      "Settlement and exit",
      "按实际出租情况核对账单，分账比例、结算时间和设备取回方式写入协议。",
      "Set the rent split, settlement schedule and equipment return process in the contract.",
    ],
  ];
  const steps = [
    [
      "选定机房和机型",
      "Choose hardware",
      "确定投放地区、设备规格与采购预算。",
      "Choose a site, configuration and budget.",
    ],
    [
      "签约、购机、上架",
      "Purchase and deploy",
      "核实设备产权、托管成本和交付清单。",
      "Confirm ownership, costs and the delivery checklist.",
    ],
    [
      "出租与结算",
      "Lease and settle",
      "按实际租期与费用对账，按约定结算。",
      "Reconcile rentals and fees under the agreement.",
    ],
  ];
  const fields = [
    ["cost", "单台购机价（美元）", "Unit cost (USD)", 10000000],
    ["hosting", "单台月支出（美元）", "Monthly costs per unit (USD)", 10000000],
    ["usage", "出租率（%）", "Occupancy (%)", 100],
    ["share", "投资人分成（%）", "Investor share (%)", 100],
  ];
  return `<section id="host-earn" class="band" aria-labelledby="invest-title"><div class="shell invest-panel">
 <div class="funding"><div class="invest-copy">
 <div class="invest-labels"><span>${ic("layers")}${tx("海外设备投资计划", "Overseas hardware investment")}</span><span>${tx("五地机房托管", "Five locations")}</span></div>
 <h2 id="invest-title">${tx("出资购置电脑，<br>交给海外机房出租。", "Fund a computer.<br>Host it overseas.")}</h2>
 <p>${tx("你选择机房、机型和台数，爱老师负责设备部署、招租和日常运维。购机前，先算清出租收入和每月开销。", "Choose a site and hardware. We arrange installation, leasing and day-to-day operations. Estimate costs and rent before purchasing.")}</p>
 <ul>${benefits.map(([icon, zh, en, text, detail]) => `<li><span>${ic(icon)}</span><div><strong>${tx(zh, en)}</strong><p>${tx(text, detail)}</p></div></li>`).join("")}</ul>
 <div class="site-strip">${ic("globe")} ${sites.map((s) => `<span>${siteButtonLabel(s)}</span>`).join("")}</div>
 </div>
 <div class="budget" data-delay="120"><div class="budget-title"><h3>${tx("测算月收益与回本周期", "Monthly income and payback")}</h3><span>USD</span></div>
 <div id="location-note"></div>
 <fieldset><legend>${tx("1. 选择机房", "1. Facility")}</legend>${locationControls("invest-sites")}</fieldset>
 <fieldset><legend>${tx("2. 设备机型", "2. Hardware")}</legend><div class="choices" id="invest-models">${models.map((m) => `<button data-model="${m.id}">${m.name}</button>`).join("")}</div></fieldset>
 <fieldset><legend>${tx("3. 计划购机台数", "3. Quantity")}</legend><div class="choices" id="counts">${[1, 2, 3, 5].map((n) => `<button data-n="${n}">${n}${tx(" 台", "")}</button>`).join("")}<input id="units" type="number" min="1" max="100" step="1" inputmode="numeric" placeholder="${tx("自定", "…")}" aria-label="${tx("自定义台数，1 至 100", "Custom quantity, 1 to 100")}"></div></fieldset>
 <details class="params"><summary>${tx("填写成本、出租率和分成比例", "Set costs, occupancy and share")}</summary><div>${fields.map(([id, zh, en, max]) => `<label>${tx(zh, en)}<input id="${id}" type="number" inputmode="decimal" placeholder="${tx("请输入", "Enter value")}" required min="${id === "cost" ? 0.01 : 0}" max="${max}" step="0.01"></label>`).join("")}</div></details>
 <div class="rent-result"><div><span id="result-name"></span><span id="unit-price"></span></div>
 <output></output><div class="rent-sub"></div>
 <div class="payback"></div><div class="ratio"><i></i></div><div class="split-caption"></div>
 </div>
 <p class="exposure">${tx("按参考月租和自填参数估算，未计税费和折旧。实际出租和收益存在不确定性。", "Illustrative estimates exclude taxes and depreciation. Occupancy and returns can vary.")}</p>
 <a class="apply" href="#contact?interest=investment">${tx("带此配置咨询设备投资", "Discuss this investment")}${ic("arrow")}</a>
 ${link("invest", "查看设备产权、分账与退出条款", "Review ownership, settlement and exit")}</div></div>
 <div class="invest-steps">${steps.map(([zh, en, text, detail], i) => `<article><span>0${i + 1}</span><div><strong>${tx(zh, en)}</strong><p>${tx(text, detail)}</p></div></article>`).join("")}</div>
 </div></section>`;
}
function bindClocks(signal, select) {
  const clocks = $$(".clock-list button").map((button) => {
    const id = button.dataset.site;
    button.onclick = () => select(id);
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: siteById(id).timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const time = button.querySelector(".local-time");
    return (now) => (time.textContent = formatter.format(now));
  });
  let timer;
  function tick() {
    const now = new Date();
    clocks.forEach((render) => render(now));
    timer = setTimeout(tick, 60000 - (now.getTime() % 60000));
  }
  tick();
  signal.addEventListener("abort", () => clearTimeout(timer));
}
function bindFacilities(modules, signal) {
  const { investment, selection } = modules;
  const world = $(".world");
  let map,
    focus = siteById(selection.region),
    overview = true;
  const cities = sites.map((s) => `<span>${shortSiteName(s)}</span>`);
  const overviewText = tx(
    cities.join("、") + "。选择城市查看租用方案。",
    "Choose a city to explore rentals in " + cities.slice(0, -1).join(", ") + " or " + cities.at(-1) + ".",
  );
  function showSite(site) {
    const place = $(".place");
    place.innerHTML = `<p>${site ? tx(...site.area) : "ASIA · NORTH AMERICA"}</p><h3>${site ? siteButtonLabel(site) : tx("五地机房", "Our facilities")}</h3>
   <p>${site ? tx(...site.text) : overviewText}</p>
   ${link("store", site ? "选购此地机位" : "选购实机", site ? "Configure here" : "Configure", "pill")}${link("node", "机房详情", "Facilities")}`;
    rise(place, 6, 1, 220);
  }
  function selectSite(id) {
    const site = siteById(id);
    if (!site) return;
    focus = site;
    $("#sample-site").textContent = shortSiteName(site);
    $("#bay-site").textContent = siteLabel(site);
    $(".bay a").href = "#contact?interest=consultation&region=" + id;
    selection.region = investment.region = id;
    const radio = $("#store input[name=nx-region]:checked");
    if (radio?.value !== id) {
      const target = $('#store input[name=nx-region][value="' + id + '"]');
      target.checked = true;
      target.dispatchEvent(new Event("change", { bubbles: true }));
    }
    $$("#invest-sites button,.clock-list button").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.site === id),
    );
    $("#location-note").textContent =
      siteLabel(site) +
      " · " +
      tx(
        "机位与费用以签约前确认为准",
        "Confirm availability and fees before purchase",
      );
  }
  const selectRegion = bindSwitch("regions", (i) => {
    overview = i === 0;
    const site = sites[i - 1];
    if (site) selectSite(site.id);
    showSite(site);
    map?.focus(site);
  });
  function fromOtherControl(id) {
    const i = sites.findIndex((s) => s.id === id);
    if (i >= 0) selectRegion(i + 1);
  }
  const chooseView = bindSwitch("views", (i, first) => {
    world.classList.toggle("photo", !!i);
    if (!first) rise(world, 6, 0.995, 300);
  });
  $("#regions").addEventListener(
    "click",
    (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      chooseView(0);
      if (b.getAttribute("aria-pressed") === "true")
        map?.focus(overview ? null : focus);
    },
    { capture: true },
  );
  import("./globe.js").then(({ mount }) => {
    if (!signal.aborted)
      map = mount(
        world,
        signal,
        sites.map((s) => ({ ...s, label: tx(...s.map) })),
        overview ? null : focus,
        fromOtherControl,
      );
  });
  $("#store").addEventListener("change", (e) => {
    if (
      e.target.name === "nx-region" &&
      (focus.id !== e.target.value || overview)
    )
      fromOtherControl(e.target.value);
  });
  $$("#invest-sites button").forEach(
    (b) => (b.onclick = () => fromOtherControl(b.dataset.site)),
  );
  bindClocks(signal, fromOtherControl);
  selectSite(focus.id);
  const units = $("#units"),
    fields = $$(".params input");
  fields.forEach((el) => {
    el.value = assumptions[el.id] ?? "";
  });
  const preset = (n) => [1, 2, 3, 5].includes(n);
  if (!preset(investment.quantity)) units.value = investment.quantity;
  let frame, previous;
  const fmt = new Intl.NumberFormat(english ? "en-US" : "zh-CN", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
  function countTo(value) {
    cancelAnimationFrame(frame);
    const node = $(".rent-result output"),
      start = performance.now(),
      old = previous;
    const write = (n) =>
      (node.textContent = fmt.format(n) + tx(" / 月", " / mo"));
    if (value === null) {
      previous = null;
      node.textContent = "—";
      return;
    }
    previous = value;
    if (reduced.matches || old == null || value === old) {
      write(value);
      return;
    }
    function step(now) {
      const p = Math.min(1, Math.max(0, (now - start) / 520));
      write(p === 1 ? value : Math.round(value + (old - value) * (1 - p) ** 3));
      if (p < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }
  function update() {
    const n = investment.quantity,
      price = modules.rate(investment.device);
    $$("#invest-models button").forEach((b) =>
      b.setAttribute("aria-pressed", investment.device === b.dataset.model),
    );
    $$("#counts button").forEach((b) =>
      b.setAttribute("aria-pressed", n === +b.dataset.n),
    );
    const valid = units.validity.valid && Number.isFinite(price) && price >= 0;
    const gross = price * n;
    fields.forEach((el) => (assumptions[el.id] = el.value));
    const [cost, expenses, usage, share] = fields.map((el) => el.valueAsNumber);
    const complete = valid && fields.every((el) => el.validity.valid);
    const rental = (gross * usage) / 100;
    const net = (rental * share) / 100 - expenses * n;
    const totalCost = cost * n;
    $("#result-name").textContent = complete
      ? tx("估算月净收入", "Estimated monthly net")
      : tx("满租参考月租金（分账前）", "Gross rent at full occupancy");
    $("#unit-price").textContent = valid
      ? fmt.format(price) + tx(" / 台", " per unit")
      : tx("待确认", "Pending");
    countTo(valid ? (complete ? net : gross) : null);
    $(".rent-sub").textContent = !valid
      ? tx("请核对台数和设备报价", "Check quantity and price")
      : complete
        ? tx("年净收入约 ", "Annual net ") +
          fmt.format(net * 12) +
          " · " +
          tx("首月投入 ", "First month ") +
          fmt.format(totalCost + expenses * n)
        : n +
          tx(
            " 台 · 尚未扣除空置、运营分成与托管费",
            " units · Before vacancy, fees and rent sharing",
          );
    $(".payback").textContent = complete
      ? net > 0
        ? tx("预计回本周期 ", "Estimated payback ") +
          Math.ceil((totalCost / net) * 10) / 10 +
          tx(" 个月", " months")
        : tx("按当前参数无法回本", "No payback at these values")
      : tx(
          "填写上方参数，查看净收入和回本周期",
          "Enter assumptions above to see net income and payback",
        );
    $(".ratio i").style.width = complete ? share + "%" : "0%";
    $(".split-caption").innerHTML =
      `<span>${tx("投资人", "Investor")} ${complete ? share + "% · " + fmt.format((rental * share) / 100) : "—"}</span><span>${tx("平台", "Platform")} ${complete ? +(100 - share).toFixed(2) + "% · " + fmt.format((rental * (100 - share)) / 100) : "—"}</span>`;
    $(".apply").href =
      "#contact?" +
      new URLSearchParams({
        interest: "investment",
        region: investment.region,
        device: investment.device,
        quantity: n,
      });
  }
  $$("#invest-models button").forEach(
    (b) =>
      (b.onclick = () => {
        investment.device = b.dataset.model;
        update();
      }),
  );
  $$("#counts button").forEach(
    (b) =>
      (b.onclick = () => {
        units.value = "";
        investment.quantity = +b.dataset.n;
        update();
      }),
  );
  units.oninput = () => {
    if (units.value && units.validity.valid)
      investment.quantity = units.valueAsNumber;
    else if (!units.value && !preset(investment.quantity))
      investment.quantity = 1;
    update();
  };
  $(".apply").onclick = (e) => {
    if (!units.reportValidity()) e.preventDefault();
  };
  $(".params").oninput = update;
  $("#invest-sites").addEventListener("click", update);
  $("#store").addEventListener("change", update);
  $("#regions").addEventListener("click", update);
  window.addEventListener("pricing-ready", update, { signal });
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
  update();
}
