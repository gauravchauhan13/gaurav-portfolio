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
          : Math.max(0, 1 - d / (b.r * 2.8)) * b.r * 0.27;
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
  function wake() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  for (const b of letters) {
    b.el.addEventListener(
      "pointerdown",
      (e) => {
        if (held || e.button !== 0 || still()) return;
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
      if (still()) return;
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
    offset = 0,
    drag = false,
    pendulum = 0,
    previous = 0;
  function swing(t: number) {
    const step = Math.min(0.033, (t - previous) / 1000);
    previous = t;
    if (!drag) {
      speed += (-26 * Math.sin(angle) - 3.1 * speed) * step;
      angle += speed * step;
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
  function release() {
    if (!pendulum) {
      previous = performance.now();
      pendulum = requestAnimationFrame(swing);
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !still()) {
      angle = 0.24;
      release();
      observer.disconnect();
    }
  });
  observer.observe(id);
  id.addEventListener(
    "pointerdown",
    (e) => {
      id.removeAttribute("data-dragged");
      if (still() || e.button !== 0) return;
      start = e.clientX;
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
      if (still()) return;
      const r = id.getBoundingClientRect(),
        x = clamp((e.clientX - r.left) / r.width - 0.5, 0.5);
      id.style.setProperty("--tilt", x * 22 + "deg");
      id.style.setProperty("--shine", 50 + x * 100 + "%");
      if (!drag) return;
      if (Math.abs(e.clientX - start) > 5) id.setAttribute("data-dragged", "");
      const a = clamp(
        offset - (e.clientX - start) / (strap.offsetHeight * 0.66),
        innerWidth < 700 ? 0.26 : 0.46,
      );
      speed = clamp((a - angle) * 36, 1.7);
      angle = a;
      release();
    },
    { signal },
  );
  function reset() {
    id.style.setProperty("--tilt", "0deg");
    id.style.setProperty("--shine", "-20%");
  }
  id.addEventListener(
    "lostpointercapture",
    () => {
      drag = false;
      reset();
      release();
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
