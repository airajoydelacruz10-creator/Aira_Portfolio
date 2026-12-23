/* Hanging ID badge: a small rope simulation. Drag it, throw it, or click to spin it.
   The strap is a chain of points; the badge hangs from the last one. */
function startLanyard() {
  const box = document.getElementById("lanyard");
  const path = document.getElementById("strap-path");
  const badge = document.getElementById("badge");
  const card = document.getElementById("badge-card");
  const shade = document.getElementById("badge-shade");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const COUNT = 12;          // strap links
  const STEP = 1 / 120;      // seconds per simulation step
  const GRAVITY = 2600;
  const TOP = -30;           // the strap starts just above the page

  let points = [];           // strap points; the last one is the badge's hook
  let weight;                // point near the badge's centre
  let link, reach;           // strap link length, hook-to-weight distance
  let held = null;
  let lean = 0;              // badge angle while it is held
  let spin = 0, spinSpeed = 0, spinGoal = 0;
  let frame = 0, last = 0, spare = 0, quiet = 0;

  const point = (x, y) => ({ x, y, px: x, py: y });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function setup(swingIn) {
    const beside = getComputedStyle(box).position === "absolute";
    const strap = beside ? clamp(innerHeight * 0.36, 200, 330) - TOP : box.clientHeight - 286 - TOP;
    link = strap / COUNT;
    reach = badge.offsetHeight * 0.58;
    const x = box.clientWidth / 2;
    const angle = swingIn ? 0.95 : 0;
    const dx = Math.sin(angle), dy = Math.cos(angle);
    points = Array.from({ length: COUNT + 1 }, (_, i) => point(x + dx * link * i, TOP + dy * link * i));
    const hook = points[COUNT];
    weight = point(hook.x + dx * reach, hook.y + dy * reach);
    held = null;
    draw();
    if (swingIn) wake();
  }

  function move(p) {
    const vx = (p.x - p.px) * 0.981, vy = (p.y - p.py) * 0.981;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy + GRAVITY * STEP * STEP;
  }

  // Pull two points back to the right distance. ma and mb say how freely each moves.
  function tie(a, b, length, ma, mb) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 0.001;
    const k = (d - length) / d / (ma + mb);
    a.x += dx * k * ma; a.y += dy * k * ma;
    b.x -= dx * k * mb; b.y -= dy * k * mb;
  }

  function step() {
    const hook = points[COUNT];
    for (let i = 1; i < COUNT; i++) move(points[i]);

    if (held) {
      // Follow the pointer, but never further than the strap allows.
      const a = points[0];
      const max = link * COUNT + reach;
      let tx = held.x, ty = held.y;
      const d = Math.hypot(tx - a.x, ty - a.y);
      if (d > max) { tx = a.x + (tx - a.x) * max / d; ty = a.y + (ty - a.y) * max / d; }
      const ox = weight.x;
      weight.px = weight.x; weight.py = weight.y;
      weight.x += (tx - weight.x) * 0.28;
      weight.y += (ty - weight.y) * 0.28;
      const speed = (weight.x - ox) / STEP;
      const pull = Math.atan2(weight.x - a.x, weight.y - a.y) * clamp((d / max - 0.75) * 4, 0, 1);
      lean += (clamp(pull + speed * 0.00018, -1.2, 1.2) - lean) * 0.09;
      hook.px = hook.x; hook.py = hook.y;
      hook.x = weight.x - Math.sin(lean) * reach;
      hook.y = weight.y - Math.cos(lean) * reach;
      spinSpeed += speed * 0.0003;
    } else {
      move(hook); move(weight);
      spinSpeed += (weight.x - weight.px) / STEP * 0.00012;
    }

    const free = held ? 0 : 1;
    for (let n = 0; n < 26; n++) {
      for (let i = 0; i < COUNT; i++) {
        const first = i === 0 ? 0 : 1;
        const end = i === COUNT - 1 ? free * 0.35 : 1;
        tie(points[i], points[i + 1], link, first, end);
      }
      if (free) tie(hook, weight, reach, 0.35, 0.12);
    }

    spinSpeed += ((spinGoal - spin) * 42 - spinSpeed * 3.4) * STEP;
    spin += spinSpeed * STEP;
  }

  function draw() {
    const p = points, hook = p[COUNT];
    let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
    for (let i = 0; i < COUNT; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ` +
           `${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ` +
           `${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
    }
    path.setAttribute("d", d);
    const angle = Math.atan2(weight.x - hook.x, weight.y - hook.y);
    badge.style.transform = `translate(${hook.x.toFixed(2)}px, ${(hook.y - 3).toFixed(2)}px) rotate(${(-angle).toFixed(4)}rad)`;
    card.style.transform = `rotateY(${spin.toFixed(4)}rad)`;
    shade.style.opacity = ((1 - Math.abs(Math.cos(spin))) * 0.4).toFixed(3);
    // Keep the shade on whichever side faces the visitor.
    shade.style.transform = `translateZ(${Math.cos(spin) >= 0 ? 0.6 : -0.6}px)`;
  }

  function tick(now) {
    spare = Math.min(spare + (now - last) / 1000, 0.05);
    last = now;
    while (spare >= STEP) { step(); spare -= STEP; }
    draw();
    const motion = Math.abs(weight.x - weight.px) + Math.abs(weight.y - weight.py) +
                   Math.abs(spinSpeed) * 0.02 + Math.abs(spinGoal - spin) * 0.1;
    quiet = !held && motion < 0.012 ? quiet + 1 : 0;
    frame = quiet > 40 ? 0 : requestAnimationFrame(tick);   // rest once it has settled
  }
  function wake() {
    if (frame) return;
    quiet = 0; spare = 0; last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const at = (e) => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

  badge.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    const m = at(e);
    badge.setPointerCapture(e.pointerId);
    held = { dx: weight.x - m.x, dy: weight.y - m.y, x: weight.x, y: weight.y, sx: m.x, sy: m.y, far: false };
    lean = Math.atan2(weight.x - points[COUNT].x, weight.y - points[COUNT].y);
    badge.classList.add("held");
    wake();
  });
  badge.addEventListener("pointermove", (e) => {
    if (!held) return;
    const m = at(e);
    held.x = m.x + held.dx; held.y = m.y + held.dy;
    if (Math.hypot(m.x - held.sx, m.y - held.sy) > 6) held.far = true;
  });
  const drop = (e) => {
    if (!held) return;
    if (!held.far && e.type === "pointerup" && !calm.matches) spinGoal += Math.PI * 2;
    held = null;
    // Cap the throw so a fast flick stays on screen.
    for (const p of [points[COUNT], weight]) {
      p.px = p.x - clamp(p.x - p.px, -14, 14);
      p.py = p.y - clamp(p.y - p.py, -14, 14);
    }
    badge.classList.remove("held");
    wake();
  };
  badge.addEventListener("pointerup", drop);
  badge.addEventListener("pointercancel", drop);

  let width = innerWidth;
  addEventListener("resize", () => {
    // Phones fire resize when the address bar hides; only a width change matters.
    if (innerWidth === width) return;
    width = innerWidth;
    setup(false);
  });

  setup(!calm.matches);
}
