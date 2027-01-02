"use client";
import { observeMotion } from "./visibility";
import { coverPhysics } from "./physics";
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const card = document.querySelector<HTMLElement>(".strap")!;
    const controller = new AbortController();
    const { signal } = controller;
    coverPhysics(document.querySelector<HTMLElement>(".cover")!, card, signal);
    const band = document.querySelector<HTMLElement>(".ribbon")!;
    const portrait = document.querySelector<HTMLElement>(".portrait")!;
    const tiles = Array.from(band.querySelectorAll<HTMLElement>(".poster"));
    const gallery = Array.from(
      document.querySelectorAll<HTMLElement>(".gallery .poster"),
    );
    let frame = 0;
    const animations = new Map<HTMLElement, Animation>();
    function play(
      el: HTMLElement,
      frames: Keyframe[],
      duration: number,
      delay = 0,
      easing = "cubic-bezier(.22,.7,.24,1)",
    ) {
      if (reduce.matches || document.documentElement.hasAttribute("data-still"))
        return;
      animations.get(el)?.cancel();
      animations.set(
        el,
        el.animate(frames, {
          duration,
          delay,
          easing,
          fill: "backwards",
        }),
      );
    }
    const middle = (tiles.length - 1) / 2;
    const desktopSpacing = 10.7;
    function spread() {
      tiles.forEach((tile, i) => {
        const offset = i - middle;
        play(
          tile,
          [
            {
              transform: `translateX(${-offset * 10}vw) rotate(${offset * 3}deg) scale(.86)`,
              composite: "add",
            },
            {
              transform: "translateX(0) rotate(0deg) scale(1)",
              composite: "add",
            },
          ],
          1050,
          Math.abs(offset) * 28,
          "cubic-bezier(.32,0,.2,1.045)",
        );
      });
    }
    function fan(el: HTMLElement, delay: number) {
      play(
        el,
        [
          {
            transform:
              "perspective(900px) rotateY(-70deg) rotate(-10deg) scale(.72)",
            clipPath: "inset(0 0 85% 0)",
          },
          { transform: "none", clipPath: "inset(0)" },
        ],
        480,
        delay,
      );
    }
    let progress = 0;
    let lastPaint = 0;
    let inView = false;
    function paint(now = performance.now()) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (
        reduce.matches ||
        document.documentElement.hasAttribute("data-still")
      ) {
        lastPaint = 0;
        animations.forEach((a) => a.cancel());
        animations.clear();
        delete band.dataset.ready;
        preview.replaceChildren();
        preview.classList.remove("open");
        gallery.forEach((el) => (el.style.transform = ""));
        portrait.style.translate = "";
        card.style.rotate = "";
        return;
      }
      const bounds = band.hasAttribute("data-active")
        ? band.getBoundingClientRect()
        : null;
      if (portrait.hasAttribute("data-visible"))
        portrait.style.translate =
          innerWidth <= 700 ? "" : "0 " + Math.min(14, scrollY * 0.035) + "px";
      if (!bounds) return;
      const target = Math.max(
        0,
        Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)),
      );
      if (bounds.bottom < 0 || bounds.top > innerHeight) {
        lastPaint = 0;
        return;
      }
      // Smooth wheel steps with the same response at any refresh rate.
      const elapsed = lastPaint
        ? Math.min(32, Math.max(0, now - lastPaint))
        : Infinity;
      lastPaint = now;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 75));
      if (Math.abs(target - progress) > 0.0005) schedule();
      else progress = target;
      const mobile = innerWidth <= 700;
      const amplitude = mobile ? 6 : 2.8;
      const spacing = mobile ? 10.2 : desktopSpacing;
      tiles.forEach((el, i) => {
        const x = (i - middle) * spacing;
        const phase = x * 0.055 + (progress - 0.5) * 4;
        const y = -amplitude * Math.sin(phase);
        // Align each card with the tangent of the travelling curve.
        const angle = Math.atan(-amplitude * 0.055 * Math.cos(phase));
        el.style.translate = `calc(-50% + ${x}vw) calc(-50% + ${y}vw)`;
        el.style.rotate = `${angle}rad`;
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function onScroll() {
      if (inView || portrait.hasAttribute("data-visible")) schedule();
    }
    const preview = document.createElement("div");
    preview.className = "preview";
    preview.setAttribute("aria-hidden", "true");
    document.body.append(preview);
    const fine = matchMedia(
      "(hover:hover) and (pointer:fine) and (min-width:1000px)",
    );
    // Use stable horizontal slots so lifting a card never changes the hit target.
    let lifted: HTMLElement | undefined;
    function lift(tile?: HTMLElement) {
      if (lifted === tile) return;
      lifted?.removeAttribute("data-lifted");
      lifted = tile;
      lifted?.setAttribute("data-lifted", "");
    }
    band.addEventListener(
      "pointermove",
      (event) => {
        if (!inView || !fine.matches || event.pointerType !== "mouse") return;
        const rect = band.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        lift(
          tiles[Math.round(middle + x / ((innerWidth * desktopSpacing) / 100))],
        );
      },
      { signal },
    );
    band.addEventListener("pointerleave", () => lift(), { signal });
    for (const poster of gallery) {
      const link = poster.closest("a")!;
      link.addEventListener(
        "pointerenter",
        (e) => {
          if (
            e.pointerType !== "mouse" ||
            !fine.matches ||
            document.documentElement.hasAttribute("data-still")
          )
            return;
          const entry = link.closest(".entry")!;
          const image = entry.querySelector(".sim") ?? poster;
          preview.replaceChildren(image.cloneNode(true));
          preview.querySelector("button")?.remove();
          preview.querySelector(".sim")?.classList.remove("playing");
          preview.inert = true;
        },
        { signal },
      );
      link.addEventListener(
        "pointermove",
        (e) => {
          if (
            e.pointerType !== "mouse" ||
            !fine.matches ||
            !preview.firstChild ||
            reduce.matches
          )
            return;
          const r = link.getBoundingClientRect();
          if (!preview.classList.contains("open")) {
            preview.querySelector(".sim")?.classList.add("playing");
            preview.classList.add("open");
          }
          const x =
            e.clientX > innerWidth - 330 ? e.clientX - 300 : e.clientX + 24;
          preview.style.translate =
            x +
            "px " +
            Math.max(6, Math.min(innerHeight - 210, e.clientY - 85)) +
            "px";
          poster.style.transform =
            "perspective(800px) rotateY(" +
            ((e.clientX - r.x) / r.width - 0.5) * 18 +
            "deg) rotateX(" +
            (0.5 - (e.clientY - r.y) / r.height) * 14 +
            "deg)";
        },
        { signal },
      );
      link.addEventListener(
        "pointerleave",
        () => {
          poster.style.transform = "";
          preview.classList.remove("open");
          preview.replaceChildren();
        },
        { signal },
      );
    }
    function syncRibbon() {
      const active =
        inView &&
        !document.hidden &&
        !reduce.matches &&
        !document.documentElement.hasAttribute("data-still");
      band.toggleAttribute("data-active", active);
      if (!active) {
        lastPaint = 0;
        lift();
        for (const tile of tiles) {
          const animation = animations.get(tile);
          if (animation?.playState === "running") animation.pause();
        }
        return;
      }
      paint();
      if (!band.hasAttribute("data-ready")) {
        spread();
        band.dataset.ready = "true";
      } else {
        for (const tile of tiles) {
          const animation = animations.get(tile);
          if (animation?.playState === "paused") animation.play();
        }
      }
    }
    // Track the middle of the strip even on short landscape screens.
    const ribbonObserver = observeMotion(
      (_, active) => {
        inView = active;
        syncRibbon();
      },
      { threshold: 0, rootMargin: "-64px 0px" },
    );
    ribbonObserver.observe(band.querySelector(".ribbon-center")!);
    reduce.addEventListener("change", syncRibbon, { signal });
    // Keep the drawings moving only while their posters are on screen.
    const drawings = observeMotion((target, active) => {
      target.toggleAttribute("data-playing", active);
      const poster = target as HTMLElement;
      const animation = animations.get(poster);
      if (!active || reduce.matches) {
        if (animation?.playState === "running") animation.pause();
      } else if (!animation) fan(poster, 0);
      else if (animation.playState === "paused") animation.play();
    });
    gallery.forEach((el) => drawings.observe(el));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    paint();
    return () => {
      lift();
      ribbonObserver.disconnect();
      delete band.dataset.ready;
      delete band.dataset.active;
      drawings.disconnect();
      animations.forEach((a) => a.cancel());
      cancelAnimationFrame(frame);
      preview.remove();
      controller.abort();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);
  return null;
}
