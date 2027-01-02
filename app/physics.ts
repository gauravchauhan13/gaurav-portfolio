import { observeMotion } from "./visibility";
const clamp = (n: number, max: number) => Math.min(max, Math.max(-max, n));
export function coverPhysics(
  cover: HTMLElement,
  strap: HTMLElement,
  signal: AbortSignal,
) {
  const letters = Array.from(
    cover.querySelectorAll<HTMLElement>("h1 span[aria-hidden]"),
    (el) => ({ el, x: 0, y: 0, vx: 0, vy: 0, cx: 0, cy: 0, r: 0 }),
  );
  type Body = (typeof letters)[number];
  let held: Body | undefined,
    dx = 0,
    dy = 0,
    frame = 0,
    last = 0,
    px = -1000,
    py = -1000;
  const still = () => document.documentElement.hasAttribute("data-still");
  function measure() {
    for (const b of letters) {
      b.cx = b.el.offsetLeft + b.el.offsetWidth / 2;
      b.cy = b.el.offsetTop + b.el.offsetHeight / 2;
      b.r = Math.min(b.el.offsetWidth * 0.55, b.el.offsetHeight * 0.43);
    }
  }
  const resize = new ResizeObserver(measure);
  resize.observe(cover);
  document.fonts.ready.then(measure);
  function update(time: number) {
    frame = 0;
    const dt = Math.min(2, (time - last) / 16.67 || 1);
    last = time;
    let moving = false;
    for (const b of letters) {
      if (b !== held) {
        const rx = b.cx - px,
          ry = b.cy - py,
          d = Math.max(1, Math.hypot(rx, ry));
        const force = still()
          ? 0
          : Math.max(0, 1 - d / (b.r * 2.8)) * b.r * 0.12;
        let tx = (force * rx) / d,
          ty = (force * ry) / d;
        if (held) {
          const ax = b.cx - held.cx - held.x,
            ay = b.cy - held.cy - held.y;
          const len = Math.max(1, Math.hypot(ax, ay)),
            overlap = Math.max(0, held.r + b.r - len);
          tx += (overlap * ax) / len;
          ty += (overlap * ay) / len;
        }
        b.vx = (b.vx + (tx - b.x) * 0.075 * dt) * Math.pow(0.76, dt);
        b.vy = (b.vy + (ty - b.y) * 0.075 * dt) * Math.pow(0.76, dt);
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        moving ||= Math.hypot(b.vx, b.vy, tx - b.x, ty - b.y) > 0.12;
      }
      b.el.style.translate = b.x + "px " + b.y + "px";
      b.el.style.setProperty(
        "--spin",
        clamp(b.x * 0.09 + b.vx * 0.35, 23) + "deg",
      );
    }
    if (moving) wake();
  }
  let coverVisible = false;
  function wake() {
    if (coverVisible && !frame) frame = requestAnimationFrame(update);
  }
  for (const b of letters) {
    b.el.addEventListener(
      "pointerdown",
      (e) => {
        if (
          e.pointerType !== "mouse" ||
          innerWidth <= 700 ||
          held ||
          e.button !== 0 ||
          still()
        )
          return;
        measure();
        held = b;
        dx = e.clientX - b.x;
        dy = e.clientY - b.y;
        b.vx = b.vy = 0;
        b.el.setPointerCapture(e.pointerId);
        b.el.classList.add("held");
      },
      { signal },
    );
    b.el.addEventListener(
      "lostpointercapture",
      () => {
        held = undefined;
        b.el.classList.remove("held");
        px = py = -1000;
        wake();
      },
      { signal },
    );
  }
  cover.addEventListener(
    "pointermove",
    (e) => {
      if (still() || e.pointerType !== "mouse" || innerWidth <= 700) return;
      const r = cover.getBoundingClientRect();
      if (held) {
        held.x = Math.max(
          held.r - held.cx,
          Math.min(r.width - held.cx - held.r, e.clientX - dx),
        );
        held.y = Math.max(
          held.r - held.cy,
          Math.min(r.height - held.cy - held.r, e.clientY - dy),
        );
      } else if (e.pointerType === "mouse") {
        px = e.clientX - r.x;
        py = e.clientY - r.y;
      }
      wake();
    },
    { signal },
  );
  cover.addEventListener(
    "pointerleave",
    () => {
      px = py = -1000;
      wake();
    },
    { signal },
  );

  const id = strap.querySelector("button")!;
  let angle = 0,
    speed = 0,
    start = 0,
    startY = 0,
    lastMove = 0,
    maxSwing = 0.2,
    entered = false,
    offset = 0,
    drag = false,
    pendulum = 0,
    previous = 0;
  function swing(t: number) {
    const step = Math.min(0.033, (t - previous) / 1000);
    previous = t;
    if (!drag) {
      speed += (-30 * Math.sin(angle) - 4.6 * speed) * step;
      angle = clamp(angle + speed * step, maxSwing);
    }
    if (still()) {
      angle = 0;
      speed = 0;
    }
    strap.style.rotate = angle + "rad";
    pendulum =
      !drag && Math.abs(angle) + Math.abs(speed) > 0.002
        ? requestAnimationFrame(swing)
        : 0;
  }
  let badgeVisible = false;
  function release() {
    if (badgeVisible && !pendulum) {
      previous = performance.now();
      pendulum = requestAnimationFrame(swing);
    }
  }
  function measureSwing() {
    const { left, right } = strap.getBoundingClientRect();
    const text = strap.nextElementSibling!.getBoundingClientRect();
    const room = Math.min(
      left,
      innerWidth - right,
      innerWidth <= 700 ? Infinity : text.left - right,
    );
    maxSwing = Math.max(
      0.075,
      Math.min(0.4, (room - 5) / (strap.offsetHeight - 30)),
    );
  }
  const observer = observeMotion((target, active) => {
    if (target !== id) {
      coverVisible = active;
      if (!active) {
        cancelAnimationFrame(frame);
        frame = 0;
        px = py = -1000;
      } else if (last) wake();
      return;
    }
    badgeVisible = active;
    if (!active) {
      cancelAnimationFrame(pendulum);
      pendulum = 0;
      return;
    }
    if (!entered && !still()) {
      entered = true;
      measureSwing();
      angle = Math.min(0.16, maxSwing);
    }
    if (angle || speed) release();
  });
  observer.observe(cover.querySelector("h1")!);
  observer.observe(id);
  id.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || drag) return;
      id.removeAttribute("data-dragged");
      if (still() || e.button !== 0) return;
      if (Math.abs(angle) < 0.01) measureSwing();
      start = e.clientX;
      startY = e.clientY;
      lastMove = e.timeStamp;
      id.setAttribute("data-down", "");
      drag = true;
      offset = angle;
      speed = 0;
      id.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  id.addEventListener(
    "pointermove",
    (e) => {
      if (still() || !e.isPrimary || (!drag && e.pointerType !== "mouse"))
        return;
      const r = id.getBoundingClientRect(),
        x = clamp((e.clientX - r.left) / r.width - 0.5, 0.5);
      const height = drag ? strap.offsetHeight : 0;
      strap.style.setProperty("--tilt", x * 22 + "deg");
      strap.style.setProperty("--shine", 50 + x * 100 + "%");
      if (!drag) return;
      if (!id.hasAttribute("data-dragged")) {
        if (Math.hypot(e.clientX - start, e.clientY - startY) < 7) return;
        id.setAttribute("data-dragged", "");
      }
      const a = clamp(
        offset - (e.clientX - start) / (height * 0.66),
        maxSwing,
      );
      speed = clamp(
        ((a - angle) * 1000) / Math.max(12, e.timeStamp - lastMove),
        1.35,
      );
      lastMove = e.timeStamp;
      angle = a;
      release();
    },
    { signal },
  );
  function reset() {
    strap.style.setProperty("--tilt", "0deg");
    strap.style.setProperty("--shine", "-20%");
  }
  id.addEventListener(
    "lostpointercapture",
    (e) => {
      if (!drag || !e.isPrimary) return;
      id.removeAttribute("data-down");
      if (e.timeStamp - lastMove > 80) speed = 0;
      drag = false;
      reset();
      release();
    },
    { signal },
  );
  id.addEventListener(
    "pointercancel",
    () => {
      id.setAttribute("data-dragged", "");
      speed = 0;
    },
    { signal },
  );
  id.addEventListener("pointerleave", reset, { signal });
  signal.addEventListener("abort", () => {
    resize.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
    cancelAnimationFrame(pendulum);
  });
}
