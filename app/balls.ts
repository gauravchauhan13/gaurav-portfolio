import { observeMotion } from "./visibility";
const dt = 1 / 120;
const limit = (n: number, max: number) => Math.min(max, Math.max(0, n));
const speed = (n: number) => Math.max(-1450, Math.min(1450, n));

export function bindBalls(zone: HTMLDivElement, gravity: boolean) {
  const abort = new AbortController();
  const balls = Array.from(zone.querySelectorAll("button"), (el) => ({
    el,
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    vx: 0,
    vy: 0,
    held: false,
  }));
  type Ball = (typeof balls)[number];
  let visible = false,
    width = 0,
    height = 0,
    size = 0,
    frame = 0,
    last = 0,
    elapsed = 0,
    quiet = 0;
  const still = () => document.documentElement.hasAttribute("data-still");
  function draw(b: Ball) {
    b.el.style.translate =
      (b.x - b.left).toFixed(2) + "px " + (b.y - b.top).toFixed(2) + "px";
  }
  function walls(b: Ball) {
    if (b.x < 0 || b.x > width) {
      b.x = limit(b.x, width);
      if ((b.x === 0 && b.vx < 0) || (b.x === width && b.vx > 0)) b.vx *= -0.72;
    }
    if (b.y < 0 || b.y >= height) {
      b.y = limit(b.y, height);
      if ((b.y === 0 && b.vy < 0) || (b.y === height && b.vy > 0)) {
        b.vy = Math.abs(b.vy) > 72 ? -b.vy * 0.61 : 0;
        b.vx *= 0.968;
      }
    }
  }
  // Equal masses exchange momentum along the contact normal. A grabbed
  // ball follows the pointer, so only its neighbour takes the impulse.
  function contact(a: Ball, b: Ball) {
    if (a.held && b.held) return;
    const dx = b.x - a.x,
      dy = b.y - a.y;
    if (dx * dx + dy * dy >= size * size) return;
    const d = Math.hypot(dx, dy),
      nx = d ? dx / d : 1,
      ny = d ? dy / d : 0;
    const share = a.held || b.held ? 1 : 0.5;
    const overlap = (size - d) * share;
    const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
    const impulse = Math.max(0, closing) * share * (closing > 65 ? 1.67 : 1);
    if (!a.held) {
      a.x -= nx * overlap;
      a.y -= ny * overlap;
      a.vx = speed(a.vx - nx * impulse);
      a.vy = speed(a.vy - ny * impulse);
    }
    if (!b.held) {
      b.x += nx * overlap;
      b.y += ny * overlap;
      b.vx = speed(b.vx + nx * impulse);
      b.vy = speed(b.vy + ny * impulse);
    }
  }
  function advance() {
    for (const b of balls) {
      if (b.held) continue;
      b.vy = Math.min(1450, b.vy + 1780 * dt);
      b.vx *= 0.997;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    // Reconcile simultaneous contacts, especially stacks on narrow screens.
    for (let pass = 0; pass < 7; pass++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) contact(balls[i], balls[j]);
      }
      for (const b of balls) if (!b.held) walls(b);
    }
  }
  function step(t: number) {
    frame = 0;
    if (still()) return;
    elapsed += last ? Math.min(0.05, (t - last) / 1000) : dt;
    last = t;
    let drift = 0;

    while (elapsed >= dt) {
      advance();
      elapsed -= dt;
      for (const b of balls) if (b.held) b.vx = b.vy = 0;
    }
    for (const b of balls) {
      if (!b.held) drift = Math.max(drift, Math.abs(b.vx), Math.abs(b.vy));
      draw(b);
    }
    quiet = drift < 5 ? quiet + 1 : 0;
    if (quiet < 24) frame = requestAnimationFrame(step);
    else {
      last = elapsed = 0;
      for (const b of balls) b.vx = b.vy = 0;
    }
  }
  function wake() {
    quiet = 0;
    if (gravity && visible && !frame && !still())
      frame = requestAnimationFrame(step);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = last = elapsed = 0;
    size = balls[0].el.offsetWidth;
    width = zone.clientWidth - size;
    height = zone.clientHeight - size;
    for (const [i, b] of balls.entries()) {
      b.x = b.left = b.el.offsetLeft;
      b.y = b.top = b.el.offsetTop;
      b.vx = gravity ? Math.sin((i + 1) * 7.8) * 210 : 0;
      b.vy = 0;
    }
    balls.forEach(draw);
    wake();
  }
  const view = observeMotion((_, active) => {
    visible = active;
    if (visible) wake();
    else {
      cancelAnimationFrame(frame);
      frame = last = elapsed = 0;
    }
  });
  view.observe(zone);
  const resize = new ResizeObserver(reset);
  resize.observe(zone);
  const motion = new MutationObserver(reset);
  motion.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-still"],
  });
  reset();
  for (const b of balls) {
    let ox = 0,
      oy = 0,
      moved = false,
      time = 0,
      vx = 0,
      vy = 0;
    const el = b.el;
    el.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || b.held) return;
        moved = false;
        if (still() || (!gravity && e.pointerType !== "mouse")) return;
        ox = e.clientX - b.x;
        oy = e.clientY - b.y;
        time = e.timeStamp;
        b.vx = b.vy = vx = vy = 0;
        moved = false;
        b.held = true;
        el.setPointerCapture(e.pointerId);
        el.setAttribute("data-down", "");
        wake();
      },
      abort,
    );
    el.addEventListener(
      "pointermove",
      (e) => {
        if (!el.hasPointerCapture(e.pointerId) || still()) return;
        const x = limit(e.clientX - ox, width),
          y = limit(e.clientY - oy, height);
        if (!moved && Math.hypot(x - b.x, y - b.y) < 4) return;
        moved = true;
        const ms = Math.max(8, e.timeStamp - time);
        const blend = 1 - Math.exp(-ms / 26);
        vx += (speed(((x - b.x) * 1000) / ms) - vx) * blend;
        vy += (speed(((y - b.y) * 1000) / ms) - vy) * blend;
        time = e.timeStamp;
        b.x = x;
        b.y = y;
        b.vx = vx * 0.55;
        b.vy = vy * 0.55;
        draw(b);
        wake();
      },
      abort,
    );
    el.addEventListener(
      "pointercancel",
      () => {
        vx = vy = 0;
      },
      abort,
    );
    el.addEventListener(
      "lostpointercapture",
      (e) => {
        b.held = false;
        el.removeAttribute("data-down");
        const release = Math.exp(-Math.max(0, e.timeStamp - time - 22) / 40);
        b.vx = vx * release;
        b.vy = vy * release;
        if (!gravity) {
          b.x = b.left;
          b.y = b.top;
          draw(b);
        }
        wake();
      },
      abort,
    );
    el.addEventListener(
      "click",
      (e) => {
        if (e.detail && moved) e.stopPropagation();
        moved = false;
      },
      abort,
    );
  }
  return () => {
    abort.abort();
    view.disconnect();
    resize.disconnect();
    motion.disconnect();
    cancelAnimationFrame(frame);
  };
}
