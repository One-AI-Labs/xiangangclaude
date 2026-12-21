// Motion profiles shared by home sections, controls and subpages.
const motionEase = "cubic-bezier(.22,1,.36,1)";
function animateUI(node, frames, duration, delay = 0) {
  if (!node || reduced.matches) return;
  return node.animate(frames, {
    duration,
    delay,
    fill: "backwards",
    easing: motionEase,
  });
}
function rise(node, y = 26, scale = 0.99, duration = 720, delay = 0, blur = 0) {
  const from = { opacity: 0, transform: `translateY(${y}px) scale(${scale})` };
  const to = { opacity: 1, transform: "translateY(0) scale(1)" };
  if (blur) {
    from.filter = `blur(${blur}px)`;
    to.filter = "blur(0px)";
  }
  return animateUI(node, [from, to], duration, delay);
}
function enterHero() {
  rise($(".eyebrow"), 8, 1, 540, 20, 8);
  rise($("#overview h1"), 14, 0.985, 720, 60, 14);
  rise($("#hero-actions p"), 10, 1, 580, 80, 8);
  rise($("#hero-actions .pair"), 10, 1, 560, 140, 6);
  rise($("#hero-actions small"), 8, 1, 540, 190, 6);
  rise($(".spotlight"), 8, 1, 550, 220, 6);
}
// Wait until the outgoing layer clears. Repeated selections only render the last request.
function makeTransition(nodes, duration, exit, render) {
  let pending,
    leaving = false,
    animations = [];
  return function switchTo(value, immediate = false) {
    pending = value;
    if (leaving) return;
    const commit = () => {
      leaving = false;
      animations = render(pending) || [];
    };
    if (immediate || reduced.matches) {
      commit();
      return;
    }
    leaving = true;
    animations.forEach((a) => a?.cancel());
    animations = nodes.map((n) =>
      animateUI(n, [{ opacity: 1, transform: "none" }, exit], duration),
    );
    const exiting = animations;
    exiting.forEach((a) => a.effect.updateTiming({ fill: "both" }));
    Promise.allSettled(exiting.map((a) => a.finished)).then(() => {
      exiting.forEach((a) => a.cancel());
      if (nodes[0].isConnected) commit();
    });
  };
}
function springTrack(stiffness, damping, mass, apply) {
  let value = 0,
    velocity = 0,
    target = 0,
    frame = 0,
    time = 0;
  function run(now) {
    let delta = Math.max(0, Math.min(0.06, (now - time) / 1000));
    time = now;
    while (delta > 0) {
      const dt = Math.min(delta, 1 / 240);
      velocity +=
        (((target - value) * stiffness - damping * velocity) * dt) / mass;
      value += dt * velocity;
      delta -= dt;
    }
    if (Math.abs(target - value) < 0.0002 && Math.abs(velocity) < 0.002) {
      value = target;
      velocity = 0;
      frame = 0;
    } else frame = requestAnimationFrame(run);
    apply(value);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  return {
    stop,
    set(next, reset = false) {
      target = next;
      if (reset || reduced.matches) {
        stop();
        value = target;
        velocity = 0;
        apply(value);
        return;
      }
      if (!frame && Math.abs(target - value) > 0.00001) {
        time = performance.now();
        frame = requestAnimationFrame(run);
      }
    },
  };
}
function bindScrollMotion(signal) {
  const header = $("#header");
  const meter = document.createElement("div");
  meter.className = "reading-progress";
  header.append(meter);
  const page = springTrack(
    260,
    34,
    1,
    (v) => (meter.style.transform = `scaleX(${v})`),
  );
  const hero = $(".hero-stage"),
    rear = $(".rear-stage");
  const computer = hero?.firstElementChild,
    ports = rear?.firstElementChild;
  const intro = springTrack(
    180,
    32,
    0.4,
    (v) =>
      (computer.style.transform = `translateY(${-28 * v}px) scale(${1 + 0.07 * v})`),
  );
  const panel = springTrack(
    180,
    30,
    0.4,
    (v) =>
      (ports.style.transform = `translateY(${14 - 28 * v}px) scale(${v < 0.5 ? 0.96 + 0.08 * v : 0.98 + 0.04 * v})`),
  );
  let frame;
  function read(reset = false) {
    frame = 0;
    const offset = window.scrollY;
    const progress =
      offset / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const front = hero?.getBoundingClientRect(),
      back = rear?.getBoundingClientRect();
    const unit = (n) => Math.max(0, Math.min(1, n));
    header.classList.toggle("scrolled", offset > 12);
    page.set(unit(progress), reset);
    if (!front) return;
    intro.set(reduced.matches ? 0 : unit(-front.top / front.height), reset);
    panel.set(
      reduced.matches
        ? 0.5
        : unit((innerHeight - back.top) / (innerHeight + back.height)),
      reset,
    );
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => read());
  }
  const size = new ResizeObserver(schedule);
  size.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", schedule, { signal });
  reduced.addEventListener("change", schedule, { signal });
  read(true);
  const sections = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.139) continue;
        const node = entry.target;
        sections.unobserve(node);
        node.classList.remove("await-entry");
        rise(node, 26, 0.99, 720, Number(node.dataset.delay || 0));
      }
    },
    { threshold: 0.14 },
  );
  $$(
    ".band>.split,.band>.shell>.split,.band>.shell:not(.split)>.display,.funding>div,.world .place,.service,.hardware .explain,.nx-pagehead,.nx-section>.nx-grid,.investment-hero,.nx-steps,.nx-node,.nx-config fieldset,.nx-faq",
  ).forEach((n) => {
    if (
      !reduced.matches &&
      n.getBoundingClientRect().top >= innerHeight &&
      n.offsetHeight < innerHeight * 4
    )
      n.classList.add("await-entry");
    sections.observe(n);
  });
  signal.addEventListener("abort", () => {
    [page, intro, panel].forEach((t) => t.stop());
    cancelAnimationFrame(frame);
    sections.disconnect();
    size.disconnect();
  });
}
function movingPill(group, signal) {
  const pill = document.createElement("span");
  pill.className = "switch-ink";
  group.prepend(pill);
  function position(instant) {
    const active = group.querySelector("[aria-pressed=true]");
    if (!active) return;
    if (instant) pill.style.transition = "none";
    pill.style.width = active.offsetWidth + "px";
    pill.style.height = active.offsetHeight + "px";
    pill.style.transform = `translate(${active.offsetLeft}px,${active.offsetTop}px)`;
    if (instant) {
      void pill.offsetWidth;
      pill.style.transition = "";
    }
  }
  const observer = new ResizeObserver(() => position(true));
  observer.observe(group);
  group
    .querySelectorAll("button")
    .forEach((button) => observer.observe(button));
  signal.addEventListener("abort", () => observer.disconnect());
  return position;
}
function bindTilt(node, signal) {
  const x = springTrack(260, 24, 1, (v) =>
    node.style.setProperty("--rx", v + "deg"),
  );
  const y = springTrack(260, 24, 1, (v) =>
    node.style.setProperty("--ry", v + "deg"),
  );
  node.onpointermove = (e) => {
    if (reduced.matches || e.pointerType === "touch") return;
    const box = node.getBoundingClientRect(),
      u = (e.clientX - box.left) / box.width,
      v = (e.clientY - box.top) / box.height;
    x.set((0.5 - v) * 16);
    y.set((u - 0.5) * 16);
    node.style.setProperty("--light", `${u * 100}% ${v * 100}%`);
  };
  node.onpointerleave = () => {
    x.set(0);
    y.set(0);
    node.style.removeProperty("--light");
  };
  signal.addEventListener("abort", () => {
    x.stop();
    y.stop();
  });
}
function bindShowroom() {
  const config = $(".nx-config"),
    summary = $("#nx-summary");
  const angles = [
    tx("正面外观", "Front"),
    tx("背面接口", "Rear"),
    tx("接入方式", "Access"),
  ];
  config.insertAdjacentHTML(
    "afterbegin",
    `<aside class="showroom">
 <div class="showroom-top">${ic("pin")} <b id="showroom-site"></b><span>${tx("实机示意", "Illustration")}</span></div>
 <div class="product-view">
 <div class="model-photo"></div><div class="model-photo advanced" hidden></div>
 <div class="access-path" hidden>${[
   ["device", "你的电脑", "Your device"],
   ["globe", "远程桌面", "Remote desktop"],
   ["box", "海外实机", "Remote computer"],
 ]
   .map(([icon, zh, en]) => `<span>${ic(icon)}${tx(zh, en)}</span>`)
   .join(ic("arrow"))}</div>
 </div>
 ${tabs("angles", angles)}
 <div class="estimate"><span></span><strong></strong></div>
 </aside>`,
  );
  config.querySelector(":scope > div").append(summary);
  const pictures = $$(".product-view>div");
  const view = makeTransition(
    [$(".product-view")],
    340,
    { opacity: 0, transform: "translateY(-6px) scale(.96)" },
    (i) => {
      pictures.forEach((p, n) => (p.hidden = i !== n));
      return [rise(pictures[i], 6, 0.96, 340)];
    },
  );
  bindSwitch("angles", view);
  const receipt = $(".estimate");
  function sync() {
    $("#showroom-site").textContent = siteLabel(
      siteById($('input[name="nx-region"]:checked').value),
    );
    const old = receipt.textContent;
    receipt.firstElementChild.textContent =
      summary.querySelector("h2").textContent +
      " · " +
      summary.querySelector("p").textContent;
    const monthly = summary.querySelector("dd").textContent;
    receipt.lastElementChild.textContent =
      monthly === tx("待确认", "To be confirmed")
        ? monthly
        : monthly + tx(" / 月起", " / mo+");
    if (old !== receipt.textContent) rise(receipt, 6, 1, 240);
  }
  sync();
  const obs = new MutationObserver(sync);
  obs.observe(summary, { childList: true });
  pageSignal.addEventListener("abort", () => obs.disconnect());
}
