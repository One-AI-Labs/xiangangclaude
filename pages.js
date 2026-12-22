(() => {
  "use strict";

  const copy = {
    download: [
      "远程桌面客户端",
      "Remote desktop client",
      "按交付指引连接马来西亚吉隆坡、越南胡志明、越南岘港、越南海防或美国奥斯汀的实机。",
      "Connect to your computer in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong or Austin using the handover guide.",
    ],
    invest: [
      "设备投资合作",
      "Hardware investment",
      "你可以出资购买电脑，放在马来西亚吉隆坡、越南胡志明、越南岘港、越南海防或美国奥斯汀的机房出租。具体机型、费用和租金分配方式，在采购前由双方商定。",
      "Considering funding hardware for rental in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong or Austin? Review ownership, running costs and rental settlement terms.",
    ],
    plans: [
      "产品方案与定价",
      "Plans & pricing",
      "选择机型和台数，查看每月租金。已有账号可选「仅设备」。",
      "Choose your hardware and subscription to estimate your workstation costs.",
    ],
    account: [
      "专属账号服务",
      "Dedicated accounts",
      "按使用场景选择订阅服务，每个账号仅供对应客户使用。",
      "Choose a subscription for your workload. Each account is dedicated to its assigned customer.",
    ],
    node: [
      "海外机房与节点",
      "Overseas locations",
      "从自己的桌面连接马来西亚吉隆坡、越南胡志明、越南岘港、越南海防或美国奥斯汀的实体设备。",
      "Computers in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong and Austin, accessible from your own desktop.",
    ],
    delivery: [
      "交付流程",
      "How delivery works",
      "从选择方案到首次接入，逐步核对每一项交付内容。",
      "From configuration to first connection, know what to check at each step.",
    ],
    faq: [
      "常见问题",
      "Frequently asked questions",
      "了解租期、费用、账号与远程接入。",
      "Answers about rental terms, pricing, accounts and remote access.",
    ],
    about: [
      "关于爱老师",
      "About 爱老师",
      "为需要长期独享海外工作环境的个人和团队，提供从设备到接入的服务。",
      "Dedicated overseas workspaces for individuals and teams, from hardware to remote access.",
    ],
    contact: [
      "联系入驻",
      "Contact & onboarding",
      "告诉我们你的使用场景，我们会据此核对设备、档期和服务范围。",
      "Tell us about your workload so we can check hardware, availability and service scope.",
    ],
    developer: [
      "开发者接入",
      "Developer access",
      "批量接入与控制台正在规划中。现阶段通过交付顾问领取远程连接指引。",
      "Batch provisioning and console access are planned. For now, your advisor provides remote connection instructions.",
    ],
    client: [
      "客户中心",
      "Customer center",
      "订单、租期与连接资料将在客户中心统一管理。",
      "Order details, rental terms and connection information will be available here.",
    ],
    privacy: [
      "隐私说明",
      "Privacy notice",
      "了解咨询表单的数据用途和处理方式。",
      "How inquiry form data is used and handled.",
    ],
    terms: [
      "服务说明",
      "Service terms",
      "下单前请与顾问核对最终服务范围。",
      "Confirm the final service scope with your advisor before ordering.",
    ],
    cookies: [
      "Cookie 与统计",
      "Cookies & analytics",
      "了解本站偏好设置与使用统计。",
      "How site preferences and usage statistics work.",
    ],
  };

  const tiers = [
    [
      "none",
      "仅设备",
      "Hardware only",
      "使用自己的工作环境和账号。",
      "Bring your own environment and account.",
    ],
    [
      "pro",
      "Pro",
      "Pro",
      "适合个人写作、对话和短期项目。",
      "For individual writing, chat and short projects.",
    ],
    [
      "max",
      "Max 5×",
      "Max 5×",
      "适合持续创作与小型工作室。",
      "For regular creative work and small studios.",
    ],
    [
      "ultra",
      "Ultra",
      "Ultra",
      "面向专业团队的高负载需求。",
      "For professional teams with sustained workloads.",
    ],
  ];
  const devices = [
    [
      "base",
      "基础机型",
      "Base model",
      "写作、查资料、调试小型项目",
      "Everyday creation and development",
    ],
    [
      "advanced",
      "高阶机型",
      "Advanced model",
      "日常编译、测试、同时运行多个项目",
      "Sustained development and team workloads",
    ],
  ];
  const interests = [
    ["consultation", "方案咨询", "Plan inquiry"],
    ["investment", "设备投资", "Equipment investment"],
    ["partnership", "商务合作", "Business partnership"],
    ["reseller", "渠道代理", "Channel partnership"],
    ["bulk", "机位 / 批量采购", "Rack space / bulk orders"],
  ];
  const steps = [
    [
      "选择方案",
      "Select a plan",
      "选择机型、订阅与台数，向顾问确认档期。",
      "Choose hardware, subscription and quantity, then confirm availability.",
    ],
    [
      "下单与付款",
      "Place your order",
      "核对报价与租赁条款，按约定渠道付款并提交订单号。",
      "Review the quote and terms, pay through the agreed channel and share your order reference.",
    ],
    [
      "人工核单",
      "Order review",
      "顾问核实到账金额、使用资格与档期后，安排设备。",
      "Your advisor verifies payment, eligibility and scheduling before assigning hardware.",
    ],
    [
      "领取资料",
      "Receive credentials",
      "通过约定的客服渠道领取连接资料、使用指引与租期说明。",
      "Collect access details, onboarding guidance and rental dates from your support contact.",
    ],
    [
      "首次接入核对",
      "First connection",
      "远程登录桌面，核对设备机型、内存与租期起止。",
      "Connect to your desktop and verify model, memory and rental dates.",
    ],
    [
      "运维与续租",
      "Support & renewal",
      "故障报修时附上订单号；如需续租，请在到期前联系顾问。",
      "Include the order reference with support requests and contact your advisor before renewal.",
    ],
  ];
  const questions = [
    [
      "可以只租设备，用自己的 Claude 账号吗？",
      "Can I use my own Claude account?",
      "可以。选购时勾选「仅设备」，报价只包含设备租赁。需要订阅时，再和顾问核对账号资格和费用。",
      "Yes. Select Hardware only. If you need a subscription, ask an advisor about eligibility and pricing.",
    ],
    [
      "出资购机后，空置期间的费用由谁承担？",
      "Who covers costs when a machine is idle?",
      "采购前需要约定机位、电力和维护等费用如何分摊。设备可能空置，租金按合同和实际出租情况结算。",
      "Agree on hosting, electricity and maintenance costs before purchase. Equipment can sit idle. Settlement depends on the lease and actual rentals.",
    ],
    [
      "租期从什么时候开始？",
      "When does the rental term begin?",
      "按月起租。请在领取连接资料时核对订单上的起止日期，实际计租时间以双方确认的订单为准。",
      "Rentals start at one month. Check the agreed start and end dates in your order when you receive access details.",
    ],
    [
      "如何续租，设备归属如何约定？",
      "How do renewals and ownership work?",
      "到期前联系顾问并提供订单号。以租代售所需月数、设备寄回或继续托管的费用须在订单中单独约定。",
      "Contact your advisor before expiry with the order number. Ownership transfers, shipping and continued hosting require a separate agreement.",
    ],
    [
      "如何确认档期、押金与付款方式？",
      "How are availability, deposits and payment confirmed?",
      "先提交意向方案。顾问会核对档期、设备月租、订阅费用、押金、币种和收款渠道，再提供书面报价。",
      "Submit your preferred configuration. Your advisor will check availability, rent, subscription fees, deposits, currency and payment channels before quoting.",
    ],
    [
      "首次接入需要准备什么？",
      "What do I need for the first connection?",
      "准备可联网的电脑或移动设备，按交付指引安装对应的远程桌面客户端。仅通过约定渠道领取和保存连接资料。",
      "Prepare an internet-connected computer or phone and install the remote desktop client specified in the handover guide. Collect credentials through the agreed channel.",
    ],
    [
      "设备或连接遇到问题怎么办？",
      "How do I report a connection or device issue?",
      "向交付顾问提供订单号、故障时间及错误提示。请勿提交密码或账号密钥，响应时限以订单约定为准。",
      "Send the order reference, incident time and error message to your advisor. Keep passwords private. Response times follow your agreement.",
    ],
    [
      "账号可以共享吗？订阅档位有什么区别？",
      "Can an account be shared, and how do tiers differ?",
      "账号仅供对应交付客户使用。各档位面向不同工作强度，资格、功能与额度须在下单前按官方规则确认。",
      "Each account is dedicated to the assigned customer. Tiers address different workloads. Eligibility, features and quotas follow official rules and must be checked before ordering.",
    ],
  ];
  const referencePrices = {
    currency: "USD",
    devices: { base: 200, advanced: 230 },
    tiers: { none: 0, pro: null, max: null, ultra: null },
    mode: "illustrative",
  };
  let pricing = referencePrices;
  const investment = {
    region: "vn",
    device: "base",
    tier: "none",
    quantity: 1,
  };
  const selection = { region: "vn", device: "base", tier: "pro", quantity: 1 };
  let interest = "consultation";
  let english = false;
  let activeRoute = "";
  let draft = {};
  let receipt = "";
  let pending = false;
  let requestId = "";
  let requestBody = "";
  const t = (zh, en) => (english ? en : zh);
  const label = (item) => t(item[1], item[2]);
  const desc = (item) => t(item[3], item[4]);
  const escape = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const get = (id) => document.getElementById(id);
  const cta = (href, text, secondary = false) =>
    `<a class="nx-button ${secondary ? "nx-outline" : ""}" href="#${href}">${text}<span aria-hidden="true">↗</span></a>`;
  const card = (title, body, kicker = "") =>
    `<article class="nx-card">${kicker ? `<small>${kicker}</small>` : ""}<h3>${title}</h3><p>${body}</p></article>`;
  const option = (v, display, initial) =>
    `<option value="${v}"${initial === v ? " selected" : ""}>${display}</option>`;
  function sectionTitle(zh, en) {
    return `<h2>${t(zh, en)}</h2>${english ? "" : `<p class="nx-sub">${en}</p>`}`;
  }
  function banner(route) {
    const c =
      route === "contact" && interest === "investment"
        ? [
            "咨询设备投资",
            "Equipment investment inquiry",
            "留下联系方式和计划投入的设备数量，方便顾问与你核对合作条件。",
            "Share your contact details and expected device count to discuss the terms.",
          ]
        : copy[route];
    const breadcrumb = `<nav class="nx-breadcrumb" aria-label="${t("当前位置", "Breadcrumb")}"><a href="#home">${t("首页", "Home")}</a><span aria-hidden="true">/</span>${t(c[0], c[1])}</nav>`;
    if (route === "invest") return breadcrumb;
    return `${breadcrumb}
      <header class="nx-pagehead">${english ? "" : `<span class="nx-overline">${c[1]}</span>`}<h1>${t(c[0], c[1])}</h1><p>${t(c[2], c[3])}</p></header>`;
  }
  function group(zh, en, body) {
    return `<section class="nx-section">${sectionTitle(zh, en)}${body}</section>`;
  }
  function price(amount) {
    if (!Number.isFinite(amount)) return t("待确认", "To be confirmed");
    return new Intl.NumberFormat(english ? "en-US" : "zh-CN", {
      style: "currency",
      currency: pricing.currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }).format(amount);
  }
  function validRate(n) {
    return Number.isFinite(n) && n >= 0;
  }
  function chosen(list, key) {
    return list.find((item) => item[0] === key) || list[0];
  }
  function plans() {
    const deviceChoices = devices
      .map(
        (x) =>
          `<label class="nx-choice"><input type="radio" name="nx-device" value="${x[0]}" ${selection.device === x[0] ? "checked" : ""}><span class="model-photo ${x[0]}" aria-hidden="true"></span><span class="nx-choice-copy"><b>${label(x)}</b><span>${desc(x)}</span><strong data-rate="${x[0]}">${price(pricing.devices[x[0]])} ${t("/ 月", "/ mo")}</strong><small>${t("芯片 / 内存 / 存储待确认", "Chip / memory / storage to be confirmed")}</small></span></label>`,
      )
      .join("");
    const tierChoices = tiers
      .map(
        (x) =>
          `<label class="nx-choice nx-tier"><input type="radio" name="nx-tier" value="${x[0]}" ${selection.tier === x[0] ? "checked" : ""}><span class="nx-choice-copy"><b>${label(x)} ${x[0] === "max" ? '<small class="nx-pick">' + t("团队推荐", "Team pick") + "</small>" : ""}</b><span>${desc(x)}</span></span></label>`,
      )
      .join("");
    return `<div class="nx-config"><div><fieldset><legend>${t("选择机房", "Select a facility")}</legend><div class="store-sites">${sites.map((s) => `<label><input type="radio" name="nx-region" value="${s.id}" ${s.id === selection.region ? "checked" : ""}>${siteButtonLabel(s)}</label>`).join("")}</div></fieldset><fieldset><legend>${t("选择实体设备", "Select hardware")}</legend><div class="nx-options">${deviceChoices}</div></fieldset>
      <fieldset><legend>${t("选择账号服务", "Select account service")}</legend><div class="nx-options">${tierChoices}</div></fieldset>
      <div class="nx-quantity"><label for="nx-qty">${t("设备数量", "Device quantity")}</label><div><button type="button" data-count="-1" aria-label="${t("减少一台", "Remove one device")}">−</button><input id="nx-qty" type="number" min="1" max="100" step="1" value="${selection.quantity}"><button type="button" data-count="1" aria-label="${t("增加一台", "Add one device")}">+</button></div></div></div>
      <aside class="nx-summary" aria-live="polite" id="nx-summary"></aside></div>`;
  }
  function updateSummary() {
    if (!get("nx-summary")) return;
    const d = pricing.devices[selection.device],
      s = pricing.tiers[selection.tier],
      n = selection.quantity;
    const total = validRate(d) && validRate(s) ? (d + s) * n : null;
    const action =
      selection.tier === "ultra"
        ? t("申请报价", "Request a quote")
        : selection.tier === "max"
          ? t("联系顾问", "Talk to an advisor")
          : t("咨询这套配置", "Ask about this setup");
    get("nx-summary").innerHTML =
      `<small class="nx-overline">${t("费用明细", "CONFIGURATION")}</small><h2>${label(chosen(devices, selection.device))}</h2><p>${label(chosen(tiers, selection.tier))} · ${n} ${t("台", "×")}</p><dl><div><dt>${t("设备月租小计", "Monthly hardware subtotal")}</dt><dd>${price(validRate(d) ? d * n : null)}</dd></div><div><dt>${t("订阅月费小计", "Monthly subscriptions")}</dt><dd>${price(validRate(s) ? s * n : null)}</dd></div><div><dt>${t("押金与结算币种", "Deposit & settlement")}</dt><dd>${t("待确认", "Pending")}</dd></div></dl><div class="nx-total"><span>${t("预计每月合计", "Estimated monthly total")}</span><strong>${price(total)}</strong></div><p class="nx-note">${t("设备月租为参考价。选配账号后，顾问会另行确认订阅费和总价。", "Hardware figures are illustrative. An advisor will quote the total when subscription fees are pending.")}</p>${cta("contact?interest=consultation", action)}<button class="copy-plan" type="button">${t("复制这套配置的链接", "Copy configuration link")}</button>`;
  }
  function tierCards() {
    return tiers
      .slice(1)
      .map((x) => card(label(x), desc(x), t("订阅档位", "Account tier")))
      .join("");
  }
  function account() {
    return (
      group(
        "订阅档位",
        "Subscription tiers",
        `<div class="nx-grid three">${tierCards()}</div>`,
      ) +
      group(
        "下单前核对",
        "Before ordering",
        `<div class="nx-list">${[
          [
            t("账号专属", "Dedicated use"),
            t(
              "账号仅供对应交付客户使用，租用人、设备绑定和更换规则由顾问在下单前核对。",
              "Accounts are assigned to individual customers. Confirm user eligibility, device association and replacement terms before ordering.",
            ),
          ],
          [
            t("资格与额度", "Eligibility & quotas"),
            t(
              "展示名称为拟定服务档位。具体订阅产品、适用区域、额度与功能以官方平台规则和最终报价为准。",
              "Displayed names refer to proposed service tiers. Official rules and the final offer determine available subscriptions, regions, quotas and features.",
            ),
          ],
          [
            t("使用与交付", "Use & handover"),
            t(
              "通过约定渠道领取资料。使用设备与账号时，请遵守适用服务条款及当地法规。",
              "Receive details through the agreed channel. Use equipment and accounts in accordance with applicable terms and local law.",
            ),
          ],
        ]
          .map(([k, v]) => `<div><h3>${k}</h3><p>${v}</p></div>`)
          .join(
            "",
          )}</div>${cta("plans", t("配置我的方案", "Configure a plan"))}`,
      )
    );
  }
  function delivery() {
    return (
      `<ol class="nx-steps">${steps.map((s, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span><h3>${t(s[0], s[1])}</h3>${english ? "" : `<small>${s[1]}</small>`}<p>${t(s[2], s[3])}</p></li>`).join("")}</ol>` +
      group(
        "首次接入核对清单",
        "First connection checklist",
        `<ul class="nx-checks">${[t("核对设备机型", "Verify the model"), t("核对内存容量", "Verify installed memory"), t("确认租期起止日期", "Confirm rental dates")].map((v) => `<li><span aria-hidden="true">✓</span> ${v}</li>`).join("")}</ul>${cta("contact", t("咨询交付安排", "Ask about delivery"))}`,
      )
    );
  }
  function faq() {
    return `<div class="nx-faq">${questions.map((q, i) => `<details name="questions" ${i === 0 ? "open" : ""}><summary>${t(q[0], q[1])}</summary><p>${t(q[2], q[3])}</p></details>`).join("")}</div><div class="nx-end"><h2>${t("还有其他问题？", "Have another question?")}</h2>${cta("contact", t("联系顾问", "Contact an advisor"))}</div>`;
  }
  function about() {
    return (
      group(
        "五地机房，整机独享",
        "Dedicated workstations in five locations",
        `<p class="nx-intro">${t("爱老师将设备部署在马来西亚吉隆坡、越南胡志明、越南岘港、越南海防和美国奥斯汀，把实体设备、本地网络和远程桌面组合成一套可按月租用的工作环境。个人创作者、开发者和团队可以按项目需要选择设备与账号服务。", "爱老师 brings hardware, local connectivity and remote desktop access together in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong and Austin. Creators, developers and teams can configure a monthly workspace around their projects.")}</p>`,
      ) +
      group(
        "服务原则",
        "Our service principles",
        `<div class="nx-grid three">${card(t("整机独享", "Dedicated hardware"), t("租期内，分配给你的实体设备由你独立使用。", "Your assigned physical machine is dedicated to you throughout the rental term."))}${card(t("交付可核对", "Verifiable handover"), t("在首次接入时核对机型、内存和租期。", "Check your model, memory and rental dates at first login."))}${card(t("服务边界清晰", "Defined scope"), t("在付款前确认配置、费用、运维和续租安排。", "Confirm specifications, fees, maintenance and renewal arrangements before payment."))}</div>${cta("node", t("了解五地机房", "Explore facilities"))}`,
      )
    );
  }
  function nodePage() {
    return (
      `<figure class="nx-node"><img src="/rack.webp" alt="${t("机柜内的实体设备", "Rack-mounted computers")}"><figcaption>${t("室内机房示意", "Illustrative facility")}</figcaption></figure>` +
      group(
        "选择机房",
        "Locations",
        `<div class="nx-grid three">${sites.map((s) => `<article class="nx-card"><h3>${siteLabel(s)}</h3><p>${t(...s.text)}</p>${cta("plans?region=" + s.id, t("选购机位", "Configure"))}</article>`).join("")}</div>`,
      )
    );
  }
  function download() {
    const platforms = ["macOS", "Windows", "iOS / Android"];
    return `<div class="nx-card downloads">${tabs("systems", platforms)}
    ${platforms
      .map(
        (os, i) => `<div class="platform-instructions" hidden><h2>${os}</h2>
    <p>${t(["向顾问确认 macOS 版本和芯片类型，领取对应客户端的官方下载地址。", "向顾问确认 Windows 系统版本，领取适配的客户端及安装说明。", "请顾问确认你的移动设备是否支持当前连接方式，再按指引前往应用商店安装。"][i], ["Confirm your macOS version and processor with your advisor for the official installer.", "Share your Windows version with your advisor to get the appropriate client and installation instructions.", "Check mobile support with your advisor before installing the recommended app from your app store."][i])}</p>
    <p>${t("使用交付资料中的地址和凭据登录，核对机房、机型与租期。", "Use the address and credentials from your handover. Check the facility, model and lease period.")}</p></div>`,
      )
      .join("")}
    ${cta("contact", t("向顾问获取客户端", "Request client access"))} ${cta("delivery", t("查看交付流程", "Delivery guide"), true)}</div>`;
  }
  function legal(route) {
    const policy = {
      privacy: [
        [
          "收集与用途",
          "Data and purpose",
          "提交表单时，平台记录称呼、联系方式、方案选择、留言及同意时间，用于回复本次咨询和跟进相应合作意向。请勿填写密码、支付信息或证件号码。",
          "The inquiry form records your name, contact details, selected plan, message and consent time to respond to your inquiry. Do not include passwords, payment details or identification numbers.",
        ],
        [
          "保存与删除",
          "Retention and deletion",
          "咨询记录的默认保存期限为 " +
            retentionDays +
            " 天。提交后请保留咨询编号，如需更正或删除，可在联系页使用原联系方式并注明编号及请求。",
          `Inquiry records are kept for ${retentionDays} days by default. Keep your inquiry reference and use the contact page with the same contact details to request correction or deletion.`,
        ],
      ],
      terms: [
        [
          "订单与报价",
          "Orders and quotes",
          "以双方确认的书面订单约定设备、档期、币种、押金与租期。设备配置器中的参考金额仅用于测算。",
          "The written order specifies hardware, availability, currency, deposits and rental dates. Prices in the configurator are illustrative.",
        ],
        [
          "账号与运维",
          "Accounts and operations",
          "账号需符合官方使用资格与当地法规。可用功能、使用限制及额度以官方规则为准；运维范围及响应时限按订单约定。",
          "Accounts are subject to official eligibility requirements and local laws. Official rules govern features, limits and quotas. Your order defines support scope and response times.",
        ],
      ],
      cookies: [
        [
          "浏览偏好",
          "Site preferences",
          "浏览器本地保存你的语言和外观选择，并在当前标签页内暂存进入咨询页的来源栏目。你可以随时切换语言或清除浏览器站点数据。",
          "Your browser stores your language and appearance preferences locally. The current tab also remembers which page led to an inquiry. Change language in the navigation or clear browser site data at any time.",
        ],
        [
          "使用统计",
          "Usage statistics",
          "页面浏览、配置变更及提交成功可触发站内统计事件。统计事件不包含姓名、联系方式或留言；启用浏览器“请勿跟踪”或全局隐私控制时，站内统计事件暂停。",
          "Page views, configuration changes and successful submissions may generate site metrics. Metrics omit names, contact details and messages. Browser Do Not Track and Global Privacy Control disable these metric events.",
        ],
        [
          "咨询记录",
          "Inquiry records",
          "只有在提交表单并同意隐私说明后，表单内容才会提交至本站。",
          "Inquiry form data is submitted to this site when you consent to the privacy notice and submit the form.",
        ],
      ],
    };
    return `<div class="nx-reading">${policy[route].map((x) => `<section><h2>${t(x[0], x[1])}</h2><p>${t(x[2], x[3])}</p></section>`).join("")}${cta("contact", t("联系平台", "Contact us"), true)}</div>`;
  }
  function developer() {
    return (
      `<section class="nx-card nx-code"><small>REMOTE ACCESS</small><h2>${t("交付参数示例", "Handover example")}</h2><p>${t("以下为字段示例，实际连接资料由顾问交付。", "Sample fields only. Your advisor provides actual connection details.")}</p><pre><code id="nx-sample">NODE=&lt;assigned-location&gt;
HOST=&lt;assigned-host&gt;
USER=&lt;assigned-user&gt;</code></pre><button class="nx-button nx-outline" type="button" id="nx-copy">${t("复制示例", "Copy example")}</button><span class="nx-note" role="status" id="nx-copy-result"></span></section>` +
      group(
        "接入资源",
        "Access resources",
        `<div class="nx-list">${["Quick start", "API reference", "Examples", "Console"].map((v, i) => `<div><h3>${t(["快速开始", "API 参考", "示例项目", "控制台"][i], v)}</h3><p>${t("即将开放", "Coming soon")}</p></div>`).join("")}</div>${cta("delivery", t("查看现行交付流程", "View the delivery process"))}`,
      )
    );
  }
  function client() {
    return `<section class="nx-card nx-reading"><small>${t("即将开放", "COMING SOON")}</small><h2>${t("现阶段通过顾问办理", "Contact your advisor for service")}</h2><p>${t("如需查询租期、续租或报修，请通过交付时约定的渠道联系顾问，附上订单号及问题描述。", "For rental dates, renewals or incident reports, contact the advisor assigned at handover with your order number and issue details.")}</p>${cta("contact", t("联系顾问", "Contact an advisor"))}</section>`;
  }
  let retentionDays = 30;
  function contact() {
    const configuration = interest === "investment" ? investment : selection;
    if (receipt)
      return `<div class="nx-card nx-receipt" role="status"><small>${t("提交成功", "RECEIVED")}</small><h2>${t("已收到你的咨询", "Your inquiry has been received")}</h2><p>${t("咨询编号", "Inquiry reference")} <strong>${escape(receipt)}</strong></p><p>${t("请保留编号，以便后续与顾问核对。", "Keep this reference for future correspondence.")}</p><button id="nx-another" class="nx-button">${t("发起新的咨询", "Start a new inquiry")}</button></div>`;
    const field = (name, title, control) =>
      `<div class="nx-field"><label for="nx-${name}">${title}</label>${control}<small class="nx-error" id="nx-${name}-error"></small></div>`;
    const req = '<span class="nx-required" aria-hidden="true"> *</span>';
    const select = (key, list, initial) =>
      `<select id="nx-${key}" name="${key}">${list.map((x) => option(x[0], label(x), initial)).join("")}</select>`;
    return `<div class="nx-contact"><form id="nx-lead" novalidate><div class="nx-form-grid">
      ${field("name", t("如何称呼你", "Your name") + req, `<input id="nx-name" name="name" value="${escape(draft.name)}" maxlength="80" autocomplete="name" required aria-describedby="nx-name-error">`)}
      ${field("interest", t("联系目的", "Reason for contact"), select("interest", interests, interest))}
      ${field(
        "channel",
        t("联系渠道", "Contact channel"),
        select(
          "channel",
          [
            ["email", "电子邮箱", "Email"],
            ["wechat", "微信", "WeChat"],
            ["telegram", "Telegram", "Telegram"],
          ],
          draft.channel || "email",
        ),
      )}
      ${field("contact", t("联系方式", "Contact details") + req, `<input id="nx-contact" name="contact" type="${(draft.channel || "email") === "email" ? "email" : "text"}" value="${escape(draft.contact)}" maxlength="160" required aria-describedby="nx-contact-error">`)}
      ${field(
        "region",
        t("意向机房", "Preferred location"),
        select(
          "region",
          sites.map((s) => [s.id, ...s.name]),
          configuration.region,
        ),
      )}
      ${field("device", t("意向机型", "Preferred device"), select("device", devices, configuration.device))}
      ${field("tier", t("账号档位", "Account tier"), select("tier", tiers, configuration.tier))}
      ${field("quantity", t("设备数量", "Device quantity"), `<input id="nx-quantity" name="quantity" type="number" min="1" max="100" step="1" value="${configuration.quantity}" required aria-describedby="nx-quantity-error">`)}
      <div class="nx-full">${field("message", t("留言需求（选填）", "Message (optional)"), `<textarea id="nx-message" name="message" rows="4" maxlength="3000" placeholder="${t("项目场景、计划租期或其他需求", "Project, rental period or other requirements")}">${escape(draft.message)}</textarea>`)}</div></div>
      <label class="nx-consent"><input id="nx-consent" type="checkbox" name="consent" required ${draft.consent ? "checked" : ""} aria-describedby="nx-consent-error"><span>${t("我已阅读", "I have read the")} <a href="#privacy">${t("隐私说明", "privacy notice")}</a>${t("，同意为本次咨询提供以上信息。", " and consent to the use of these details for this inquiry.")}</span></label>
      <small class="nx-error" id="nx-consent-error"></small><p class="nx-error" id="nx-status" role="status"></p><button class="nx-button" id="nx-submit" type="submit" ${pending ? "disabled" : ""}>${pending ? t("正在提交…", "Submitting…") : t("提交咨询", "Send inquiry")} <span aria-hidden="true">↗</span></button></form>
      <aside class="nx-aside"><small class="nx-overline">ONBOARDING</small><h2>${t("提交之后", "What happens next")}</h2><ol>${(interest ===
      "investment"
        ? [
            t(
              "核对意向机型、数量与预算。",
              "Review hardware, quantities and budget.",
            ),
            t(
              "沟通机房托管、运维和空置成本。",
              "Discuss hosting, maintenance and vacancy costs.",
            ),
            t(
              "逐项确认产权、结算和退出条款。",
              "Review ownership, settlement and exit terms.",
            ),
          ]
        : [
            t(
              "顾问根据你的使用场景核对设备与订阅档位。",
              "An advisor reviews your hardware and subscription needs.",
            ),
            t(
              "通过你留下的联系方式确认档期、费用和交付方式。",
              "We confirm availability, costs and handover using your preferred contact channel.",
            ),
            t(
              "双方确认订单后，安排设备与首次接入。",
              "After the order is confirmed, we arrange hardware and your first connection.",
            ),
          ]
      )
        .map((v, i) => `<li><small>0${i + 1}</small><p>${v}</p></li>`)
        .join(
          "",
        )}</ol>${interest === "investment" ? cta("invest", t("查看合作说明", "Review terms"), true) : cta("delivery", t("了解交付流程", "Explore delivery"), true)}</aside></div>`;
  }
  function track(type, detail = {}) {
    window.dispatchEvent(
      new CustomEvent("nexus:event", { detail: { type, ...detail } }),
    );
  }
  function bindPlans() {
    updateSummary();
    const panel = get("content").querySelector(".nx-config");
    const topShare = get("share-plan");
    const timers = new WeakMap();
    async function copyPlan(button) {
      const url = new URL("/", location.origin);
      url.hash = "plans?" + new URLSearchParams(selection);
      const original =
        button === topShare
          ? t("复制当前配置链接", "Copy configuration link")
          : t("复制这套配置的链接", "Copy configuration link");
      try {
        await navigator.clipboard.writeText(url.href);
      } catch {
        window.prompt(t("复制配置链接", "Copy this link"), url.href);
        return;
      }
      if (url.hash !== "#plans?" + new URLSearchParams(selection)) return;
      button.textContent = t("配置链接已复制", "Link copied");
      clearTimeout(timers.get(button));
      timers.set(
        button,
        setTimeout(() => (button.textContent = original), 2000),
      );
    }
    if (topShare) topShare.onclick = () => copyPlan(topShare);
    function refresh() {
      if (topShare)
        topShare.textContent = t("复制当前配置链接", "Copy configuration link");
      get("nx-qty").value = selection.quantity;
      panel.querySelector('[data-count="-1"]').disabled =
        selection.quantity <= 1;
      panel.querySelector('[data-count="1"]').disabled =
        selection.quantity >= 100;
      updateSummary();
    }
    panel.addEventListener("change", (e) => {
      if (e.target.name === "nx-region") selection.region = e.target.value;
      if (e.target.name === "nx-device") selection.device = e.target.value;
      if (e.target.name === "nx-tier") selection.tier = e.target.value;
      if (e.target.id === "nx-qty")
        selection.quantity = Math.min(
          100,
          Math.max(1, Math.round(Number(e.target.value) || 1)),
        );
      refresh();
      track("configuration_change", { ...selection });
    });
    panel.addEventListener("click", (e) => {
      const share = e.target.closest(".copy-plan");
      if (share) return copyPlan(share);
      const button = e.target.closest("[data-count]");
      if (!button) return;
      selection.quantity = Math.max(
        1,
        Math.min(100, selection.quantity + Number(button.dataset.count)),
      );
      refresh();
      track("configuration_change", { ...selection });
    });
    refresh();
  }
  function fieldError(el) {
    const out = get("nx-" + el.name + "-error");
    if (!out) return true;
    let error = "";
    if (
      el.required &&
      (el.type === "checkbox" ? !el.checked : !el.value.trim())
    )
      error = t("请完成此项。", "Please complete this field.");
    else if (
      !el.validity.valid ||
      (el.type === "email" && !/^\S+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))
    )
      error =
        el.type === "email"
          ? t("请输入有效邮箱。", "Enter a valid email address.")
          : t(
              "请输入 1 至 100 之间的整数。",
              "Enter a whole number between 1 and 100.",
            );
    out.textContent = error;
    if (error) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    return !error;
  }
  function bindContact() {
    if (receipt) {
      get("nx-another").onclick = () => {
        receipt = "";
        window.renderPage("contact", english);
      };
      return;
    }
    const form = get("nx-lead");
    const configuration = interest === "investment" ? investment : selection;
    function save() {
      const f = form.elements;
      draft = {
        name: f.name.value,
        channel: f.channel.value,
        contact: f.contact.value,
        message: f.message.value,
        consent: f.consent.checked,
      };
      interest = f.interest.value;
      Object.assign(configuration, {
        region: f.region.value,
        device: f.device.value,
        tier: f.tier.value,
        quantity: Math.min(
          100,
          Math.max(1, Math.round(Number(f.quantity.value) || 1)),
        ),
      });
      f.contact.type = f.channel.value === "email" ? "email" : "text";
      f.contact.autocomplete = f.channel.value === "email" ? "email" : "off";
      f.contact.placeholder = {
        email: "name@example.com",
        wechat: t("微信号", "WeChat ID"),
        telegram: "@username",
      }[f.channel.value];
    }
    function updatePurpose() {
      const investing = interest === "investment";
      const tier = form.elements.tier;
      tier.closest(".nx-field").hidden = investing;
      tier.disabled = investing;
      form.elements.message.placeholder = investing
        ? t(
            "计划采购的设备、预算或希望了解的合作条款",
            "Hardware, budget or terms you want to discuss",
          )
        : t(
            "项目场景、计划租期或其他需求",
            "Project, rental period or other requirements",
          );
    }
    save();
    updatePurpose();
    form.elements.interest.onchange = () => {
      save();
      history.replaceState(history.state, "", "#contact?interest=" + interest);
      window.renderPage("contact", english);
      get("nx-interest").focus();
    };
    form.addEventListener("input", (e) => {
      save();
      if (e.target.hasAttribute("aria-invalid")) fieldError(e.target);
    });
    form.addEventListener("focusout", (e) => {
      if (e.target.name) fieldError(e.target);
    });
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (pending) return;
      const invalid = Array.from(form.elements).filter(
        (el) => el.name && !fieldError(el),
      );
      if (invalid.length) {
        invalid[0].focus();
        return;
      }
      save();
      let source = "contact";
      try {
        source = sessionStorage.getItem("nexusLeadSource") || source;
      } catch {}
      const payload = { ...draft, ...configuration, interest, source };
      if (interest === "investment") payload.tier = "none";
      const serialized = JSON.stringify(payload);
      if (requestBody !== serialized || !requestId) {
        requestId =
          globalThis.crypto?.randomUUID?.() ||
          "lead-" +
            Date.now().toString(36) +
            "-" +
            Math.random().toString(36).slice(2);
        requestBody = serialized;
      }
      pending = true;
      get("nx-submit").disabled = true;
      get("nx-submit").textContent = t("正在提交…", "Submitting…");
      get("nx-status").textContent = "";
      try {
        const resp = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, requestId }),
        });
        const result = await resp.json();
        if (!resp.ok || !result.ok || !result.id)
          throw new Error("submission_failed");
        receipt = result.id;
        draft = {};
        requestId = "";
        requestBody = "";
        window.dispatchEvent(new Event("nexus:lead-saved"));
      } catch {
        if (get("nx-status"))
          get("nx-status").textContent = t(
            "未能提交，已保留填写内容。请检查网络后重试。",
            "Could not submit. Your entries are preserved. Check your connection and retry.",
          );
      } finally {
        pending = false;
        if (get("nx-lead") && receipt) {
          window.renderPage("contact", english);
          get("content")
            .querySelector(".nx-receipt")
            ?.scrollIntoView({ block: "center" });
        } else if (get("nx-submit")) {
          get("nx-submit").disabled = false;
          get("nx-submit").textContent = t("提交咨询 ↗", "Send inquiry ↗");
        }
      }
    };
  }
  function invest() {
    const topics = [
      [
        "电脑归谁所有？",
        "Purchase and ownership",
        "采购前，双方约定由谁购买、发票开给谁，以及如何凭设备序列号验收。",
        "Discuss quantity, hardware budget, ownership documents and acceptance checks.",
      ],
      [
        "空置时也要付费吗？",
        "Hosting and operations",
        "机位、电费、网络和维修可能分别计费。签约前需列明哪些费用在设备闲置时仍要支付。",
        "Agree on rack, power, network and repair costs, including charges during idle periods.",
      ],
      [
        "租金怎么分，设备怎么取回？",
        "Settlement and exit",
        "双方在合同中约定租金分配比例、对账周期，以及结束合作后设备的取回或转让方式。",
        "Review rent calculations, statement dates and options to collect or transfer the equipment.",
      ],
    ];
    const [title, name, description, detail] = copy.invest;
    return (
      `<header class="investment-hero">
      <div>
        <h1>${t(title, name)}</h1>
        <p>${t(description, detail)}</p>
        ${cta("contact?interest=investment", t("咨询设备投资", "Discuss equipment investment"))}
      </div>
      <figure>
        <img src="/rack.webp" alt="${t("机架上排列的实体电脑", "Computers mounted in racks")}">
        <figcaption>${t("室内机房示意", "Illustrative facility")}</figcaption>
      </figure>
    </header>` +
      group(
        "合作条款",
        "Investment terms",
        `<dl class="terms-list">${topics.map(([zh, en, body, detail]) => `<div><dt>${t(zh, en)}</dt><dd>${t(body, detail)}</dd></div>`).join("")}</dl>
      <p class="nx-intro">${t("设备可能空置、折旧或需要维修，实际收益会随出租情况和成本变化。具体权责与结算方式以双方签署的协议为准。", "Vacancy, depreciation and repairs can affect returns. Responsibilities and settlement terms are set out in the signed agreement.")}</p>
      ${cta("contact?interest=investment", t("咨询设备投资", "Discuss equipment investment"))}`,
      )
    );
  }
  const renderers = {
    invest,
    plans,
    account,
    node: nodePage,
    delivery,
    faq,
    about,
    contact,
    developer,
    client,
    download,
    privacy: () => legal("privacy"),
    terms: () => legal("terms"),
    cookies: () => legal("cookies"),
  };
  window.homeModules = (en) => {
    english = en;
    activeRoute = "home";
    return {
      selection,
      investment,
      rate: (id) => pricing.devices[id],
      store: plans(),
      faq: faq(),
      tiers: tiers.map((x) => ({
        id: x[0],
        name: label(x),
        description: desc(x),
      })),
      models: devices.map((x) => ({
        id: x[0],
        name: label(x),
        description: desc(x),
        rate: price(pricing.devices[x[0]]),
      })),
      bindPlans,
    };
  };
  window.renderPage = (route, en = false) => {
    route = String(route).replace(/^#\/?/, "").split("?")[0];
    if (!Object.hasOwn(renderers, route)) return false;
    english = en === true || en === "en";
    activeRoute = route;
    const options = new URLSearchParams(location.hash.split("?")[1]);
    const count = Number(options.get("quantity"));
    if (
      route === "plans" ||
      (route === "contact" && options.get("interest") === "investment")
    ) {
      const target = route === "plans" ? selection : investment;
      if (siteById(options.get("region")))
        target.region = options.get("region");
      if (devices.some(([id]) => id === options.get("device")))
        target.device = options.get("device");
      if (Number.isInteger(count) && count >= 1 && count <= 100) {
        if (route === "plans") selection.quantity = count;
        else {
          investment.quantity = count;
          history.replaceState(
            history.state,
            "",
            "#contact?interest=investment",
          );
        }
      }
    }
    if (route === "plans") {
      const tier = options.get("tier");
      if (tiers.some(([id]) => id === tier)) selection.tier = tier;

      if (options.size) history.replaceState(history.state, "", "#plans");
    }
    if (route === "contact") {
      if (options.get("interest") === "consultation" && siteById(options.get("region")))
        selection.region = options.get("region");
      if (receipt && !get("nx-lead") && !document.querySelector(".nx-receipt"))
        receipt = "";
      const i = new URLSearchParams(location.hash.split("?")[1] || "").get(
        "interest",
      );
      if (i && interests.some((a) => a[0] === i)) interest = i;
      else if (!i && interest === "investment") interest = "consultation";
    }
    const node = get("content");
    node.innerHTML = `<div class="nx-page">${banner(route)}${renderers[route]()}</div>`;
    document.title = `${t(copy[route][0], copy[route][1])} · 爱老师`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t(copy[route][2], copy[route][3]));
    if (route === "plans") bindPlans();
    if (route === "contact") bindContact();
    if (route === "developer")
      get("nx-copy").onclick = async () => {
        try {
          await navigator.clipboard.writeText(get("nx-sample").textContent);
          get("nx-copy-result").textContent = t(" 已复制", " Copied");
        } catch {
          const range = document.createRange();
          range.selectNodeContents(get("nx-sample"));
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          get("nx-copy-result").textContent = t(
            " 已选中，请手动复制",
            " Selected. Use your copy command.",
          );
        }
      };
    return true;
  };
  fetch("/api/config")
    .then((r) => (r.ok ? r.json() : null))
    .then((c) => {
      if (Number.isInteger(c?.retentionDays) && c.retentionDays > 0)
        retentionDays = c.retentionDays;
      if (
        c?.pricing?.currency === "USD" &&
        c.pricing.devices &&
        c.pricing.tiers
      ) {
        pricing = c.pricing;
        window.dispatchEvent(new Event("pricing-ready"));
        document.querySelectorAll("[data-rate]").forEach((el) => {
          el.textContent =
            price(pricing.devices[el.dataset.rate]) + t(" / 月", " / mo");
        });
        if (get("nx-summary")) updateSummary();
      }
      if (
        activeRoute === "privacy" &&
        document.querySelector(".nx-reading") &&
        location.hash.startsWith("#privacy")
      )
        window.renderPage("privacy", english);
    })
    .catch(() => {});
})();
