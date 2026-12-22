"use client";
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
    const tiles = Array.from(band.children) as HTMLElement[];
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
    ) {
      if (reduce.matches || document.documentElement.hasAttribute("data-still"))
        return;
      animations.get(el)?.cancel();
      animations.set(
        el,
        el.animate(frames, {
          duration,
          delay,
          easing: "cubic-bezier(.22,.7,.24,1)",
          fill: "backwards",
        }),
      );
    }
    function sweep() {
      tiles.forEach((tile, i) => {
        const side = Math.sign(i - (tiles.length - 1) / 2);
        play(
          tile,
          [
            { transform: "translate(-85vw, 14vw) rotate(-28deg) scale(.48)" },
            {
              transform:
                "translate(" + side * 4 + "vw,-3vw) rotate(8deg) scale(1.45)",
              offset: 0.49,
            },
            {
              transform:
                "translate(" +
                side * 2 +
                "vw,0) rotateY(" +
                side * 42 +
                "deg) scale(.93)",
              offset: 0.82,
            },
            { transform: "none" },
          ],
          2300,
          (tiles.length - 1 - i) * 105,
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
    function paint() {
      frame = 0;
      if (
        reduce.matches ||
        document.documentElement.hasAttribute("data-still")
      ) {
        animations.forEach((a) => a.cancel());
        preview.replaceChildren();
        preview.classList.remove("open");
        gallery.forEach((el) => (el.style.transform = ""));
        portrait.style.translate = "";
        card.style.rotate = "";
        return;
      }
      const bounds = band.getBoundingClientRect();
      const t = Math.max(
        0,
        Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)),
      );
      if (portrait.hasAttribute("data-visible"))
        portrait.style.translate =
          innerWidth <= 700 ? "" : "0 " + Math.min(14, scrollY * 0.035) + "px";
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const mobile = innerWidth <= 700;
      tiles.forEach((el, i) => {
        const u = i - (tiles.length - 1) / 2;
        const x = u * (mobile ? 10.4 : 11) * (1 + 0.12 * Math.sin(t * Math.PI));
        const y = Math.sin(u * 0.7 + t * 5) * 3 * (1 - t) - x * t * 0.19;
        el.style.translate =
          "calc(-50% + " +
          x +
          "vw) calc(-50% + " +
          y * (mobile ? 1.8 : 1) +
          "vw)";
        el.style.rotate = -10 + 16 * Math.cos(u * 0.6 + t * 4) + "deg";
        el.style.scale = String(1 + 0.1 * Math.cos(u - t * 7));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const preview = document.createElement("div");
    preview.className = "preview";
    preview.setAttribute("aria-hidden", "true");
    document.body.append(preview);
    const fine = matchMedia(
      "(hover:hover) and (pointer:fine) and (min-width:1000px)",
    );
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
          preview.querySelector(".sim")?.classList.add("playing");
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
          preview.classList.add("open");
          const r = link.getBoundingClientRect();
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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          const nodes = target === band ? tiles : [target as HTMLElement];
          if (!isIntersecting || reduce.matches) {
            for (const n of nodes) {
              const a = animations.get(n);
              if (a?.playState === "running") a.pause();
            }
            return;
          }
          if (nodes.every((n) => animations.has(n))) {
            nodes.forEach((n) => {
              const a = animations.get(n);
              if (a?.playState === "paused") a.play();
            });
            return;
          }
          if (target === band) {
            paint();
            sweep();
          } else fan(target as HTMLElement, 0);
        });
      },
      { threshold: 0 },
    );
    // Keep the drawings moving only while their posters are on screen.
    const drawings = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-playing", entry.isIntersecting);
      }
    });
    gallery.forEach((el) => drawings.observe(el));
    [band, ...gallery].forEach((el) => observer.observe(el));
    band.dataset.ready = "true";

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    paint();
    return () => {
      observer.disconnect();
      drawings.disconnect();
      animations.forEach((a) => a.cancel());
      cancelAnimationFrame(frame);
      preview.remove();
      controller.abort();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);
  return null;
}
