import land from "./land.js";
const degree = Math.PI / 180;
function vector(lon, lat) {
  const r = Math.cos(lat * degree);
  return [
    Math.sin(lon * degree) * r,
    Math.sin(lat * degree),
    Math.cos(lon * degree) * r,
  ];
}
const points = [];
land.forEach((row, j) => {
  for (let i = 0; i < row.length; i += 2)
    for (
      let x = row[i];
      x < (row[i + 1] ?? 180);
      x += 1.1 / Math.cos((j - 89.5) * degree)
    )
      points.push(vector(x + 0.5, j - 89.5));
});

export function mount(world, signal, sites, initial, choose) {
  const pins = sites.map((s) => ({ ...s, coords: vector(...s.point) }));
  const planet = [185, 33];
  let active = initial,
    flight;
  const [startX, startY] = active?.point ?? planet;
  const canvas = world.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  if (!ctx) return;
  let lon = startX,
    lat = startY,
    zoom = 1,
    drag,
    frame;
  const button = (id) => world.querySelector("#" + id);
  function paint() {
    frame = null;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(2, devicePixelRatio);
    if (
      canvas.width !== Math.round(w * ratio) ||
      canvas.height !== Math.round(h * ratio)
    ) {
      canvas.width = w * ratio;
      canvas.height = h * ratio;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2,
      cy = h / 2,
      r = Math.min(w, h) * 0.455 * zoom;
    const a = Math.cos(lon * degree),
      b = Math.sin(lon * degree),
      c = Math.cos(lat * degree),
      d = Math.sin(lat * degree);
    function project([x, y, z]) {
      const depth = b * x + a * z;
      return [
        cx + r * (a * x - b * z),
        cy - r * (c * y - d * depth),
        d * y + c * depth,
      ];
    }
    function circle(x, y, size, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    const ocean = ctx.createRadialGradient(
      cx - r * 0.28,
      cy - r * 0.34,
      0,
      cx,
      cy,
      r,
    );
    ocean.addColorStop(0, "#193e74");
    ocean.addColorStop(0.8, "#091933");
    ocean.addColorStop(0.97, "#102f5b");
    ocean.addColorStop(1, "#528ccc");
    ctx.shadowBlur = 45;
    ctx.shadowColor = "#1e68d48a";
    circle(cx, cy, r, ocean);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#81b4ff33";
    ctx.lineWidth = 0.6;
    for (let line = -180; line < 180; line += 15) {
      for (const meridian of [true, false]) {
        if (!meridian && Math.abs(line) >= 90) continue;
        ctx.beginPath();
        let pen = false;
        for (let k = -180; k <= 180; k += 2) {
          const [x, y, z] = project(
            meridian ? vector(line, k / 2) : vector(k, line),
          );
          if (z <= 0) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          pen = true;
        }
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#81baff";
    for (const dot of points) {
      const [x, y, z] = project(dot);
      if (z <= 0) continue;
      ctx.globalAlpha = 0.32 + 0.52 * z;
      const size = Math.max(1, r * 0.01);
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.font = "600 14px system-ui";
    ctx.textBaseline = "middle";
    // Keep nearby city labels separate even when the globe is zoomed out.
    const visible = [];
    for (const pin of pins) {
      const [x, y, z] = project(pin.coords);
      pin.hit = null;
      if (z <= 0 || x < 0 || x > w || y < 0 || y > h) continue;
      const labelWidth = ctx.measureText(pin.label).width + 18;
      const right = x < cx;
      const lx = right
        ? Math.min(w - labelWidth - 4, x + 24)
        : Math.max(4, x - labelWidth - 24);
      pin.hit = { x, y, lx, ly: y - 13, labelWidth, right };
      visible.push(pin);
    }
    visible.sort((a, b) => a.hit.y - b.hit.y);
    let bottom = 4;
    for (const { hit } of visible) {
      hit.ly = Math.max(hit.ly, bottom);
      bottom = hit.ly + 31;
    }
    let top = h - 30;
    for (const pin of visible.reverse()) {
      pin.hit.ly = Math.min(pin.hit.ly, top);
      top = pin.hit.ly - 31;
      const { x, y, lx, ly, labelWidth, right } = pin.hit;
      const selected = pin.id === active?.id || !active;
      const rgb = selected ? "67,240,187" : "136,182,255";
      ctx.strokeStyle = "rgba(" + rgb + ",.8)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(right ? lx : lx + labelWidth, ly + 13);
      ctx.stroke();
      circle(x, y, 10, "rgba(" + rgb + ",.2)");
      circle(x, y, 6, "rgba(" + rgb + ",.5)");
      circle(x, y, 3.5, selected ? "#caffef" : "#d3e2ff");
      ctx.beginPath();
      ctx.roundRect(lx, ly, labelWidth, 26, 9);
      ctx.fillStyle = "#06162de0";
      ctx.fill();
      ctx.fillStyle = pin.id === active?.id ? "#43f0bb" : "#fff";
      ctx.textAlign = "center";
      ctx.fillText(pin.label, lx + labelWidth / 2, ly + 13);
    }
    button("magnify").value = zoom;
    button("plus").disabled = zoom >= 3;
    button("minus").disabled = zoom <= 0.75;
  }
  function render() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  const observer = new ResizeObserver(render);
  observer.observe(canvas);
  function hit(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    let nearest, distance = 16;
    for (const pin of pins) {
      const h = pin.hit;
      if (!h) continue;
      if (x >= h.lx && x < h.lx + h.labelWidth && y >= h.ly && y < h.ly + 26)
        return pin;
      const d = Math.hypot(x - h.x, y - h.y);
      if (d < distance) {
        nearest = pin;
        distance = d;
      }
    }
    return nearest;
  }
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) {
      const pin = hit(e);
      if (pin) {
        if (active?.id === pin.id) focus(pin);
        else choose(pin.id);
      }
    }
  };
  canvas.onpointerdown = (e) => {
    cancelAnimationFrame(flight);
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, lon, lat];
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onpointermove = (e) => {
    if (!drag) {
      canvas.style.cursor = hit(e) ? "pointer" : "grab";
      return;
    }
    canvas.style.cursor = "grabbing";
    lon = drag[2] - ((e.clientX - drag[0]) * 0.32) / zoom;
    lat = Math.min(
      85,
      Math.max(-85, drag[3] + ((e.clientY - drag[1]) * 0.32) / zoom),
    );
    render();
  };
  const toggle = button("wheel");
  let target = zoom,
    zoomFrame,
    previous;
  function adjust(value) {
    target = Math.min(3, Math.max(0.75, value));
    if (zoomFrame) return;
    previous = performance.now();
    function step(now) {
      const factor = 1 - Math.exp(-Math.max(now - previous, 1) / 72);
      previous = now;
      zoom += factor * (target - zoom);
      if (
        Math.abs(target - zoom) < 0.002 ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        zoom = target;
        zoomFrame = null;
      } else zoomFrame = requestAnimationFrame(step);
      render();
    }
    zoomFrame = requestAnimationFrame(step);
  }
  toggle.onclick = () =>
    toggle.setAttribute(
      "aria-pressed",
      toggle.getAttribute("aria-pressed") !== "true",
    );
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (
        !world.classList.contains("expanded") &&
        toggle.getAttribute("aria-pressed") !== "true"
      )
        return;
      e.preventDefault();
      adjust(
        target * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.045 : 0.0018)),
      );
    },
    { passive: false, signal },
  );
  canvas.ondblclick = () => adjust(target * 1.45);
  button("magnify").oninput = (e) => {
    zoom = target = e.target.valueAsNumber;
    render();
  };
  button("plus").onclick = () => adjust(target + 0.25);
  button("minus").onclick = () => adjust(target - 0.25);
  function focus(site) {
    active = site;
    const [x, y] = site?.point ?? planet;
    const from = lon,
      oldLat = lat,
      delta = ((((x - lon) % 360) + 540) % 360) - 180;
    cancelAnimationFrame(flight);
    const start = performance.now();
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function move(time) {
      const p = instant ? 1 : Math.max(0, Math.min(1, (time - start) / 900));
      const fraction = p * p * (3 - 2 * p);
      lon = from + delta * fraction;
      lat = oldLat + (y - oldLat) * fraction;
      render();
      if (p < 1) flight = requestAnimationFrame(move);
    }
    move(start);
    adjust(site ? 1.28 : 1);
  }
  button("reset").onclick = () => focus(active);
  const restore = () => world.classList.remove("expanded");
  button("expand").onclick = () => world.classList.toggle("expanded");
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") restore();
    },
    { signal },
  );
  signal.addEventListener("abort", () => {
    observer.disconnect();
    cancelAnimationFrame(flight);
    cancelAnimationFrame(zoomFrame);
    cancelAnimationFrame(frame);
  });
  return { focus };
}
