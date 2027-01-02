"use client";
import { observeMotion } from "./visibility";
import { Icon } from "./Icon";
import { useEffect, useRef, useState } from "react";
import { email, profiles } from "./data";
export function Controls() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const low =
      navigator.hardwareConcurrency <= 2 ||
      (navigator as Navigator & { connection?: { saveData: boolean } })
        .connection?.saveData;
    const abort = new AbortController(),
      { signal } = abort;
    function sync() {
      root.toggleAttribute("data-still", !!low || reduce.matches);
      if (root.hasAttribute("data-still")) root.removeAttribute("data-arrive");
    }
    sync();
    document.addEventListener(
      "animationend",
      (event) => {
        if (
          event.animationName === "settle" &&
          event.target === document.querySelector(".cover h1 span:last-child")
        )
          root.removeAttribute("data-arrive");
      },
      { signal },
    );
    reduce.addEventListener("change", sync, { signal });
    const progress = document.querySelector<HTMLElement>(".progress")!;
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("nav a"),
    );
    const targets = links.map((a) => document.getElementById(a.hash.slice(1)));
    let frame = 0;
    let current = -1;
    function paint() {
      frame = 0;
      const height = innerHeight;
      const length = root.scrollHeight - height;
      const y = scrollY;
      // Finish layout reads before updating the progress bar or navigation.
      let active = -1;
      if (length - y < 5) active = links.length - 1;
      else {
        for (let i = targets.length - 1; i >= 0; i--) {
          const section = targets[i];
          if (section && section.getBoundingClientRect().top < height * 0.34) {
            active = i;
            break;
          }
        }
      }
      progress.style.transform =
        "scaleX(" + Math.max(0, Math.min(1, y / Math.max(1, length))) + ")";
      if (current === active) return;
      links[current]?.removeAttribute("aria-current");
      links[active]?.setAttribute("aria-current", "location");
      current = active;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("scroll", schedule, { signal, passive: true });
    window.addEventListener("resize", schedule, { signal });
    const dimensions = new ResizeObserver(schedule);
    dimensions.observe(document.body);
    schedule();
    let count = 0,
      last = 0;
    document.querySelector<HTMLElement>(".brand")!.addEventListener(
      "click",
      (e) => {
        if (
          location.pathname !== "/" ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          e.altKey
        )
          return;

        const now = performance.now();
        count = now - last < 900 ? count + 1 : 1;
        last = now;
        if (count >= 3) {
          root.toggleAttribute("data-secret");
          count = 0;
        }
      },
      { signal },
    );
    const observer = observeMotion((target, active) => {
      if (
        target.matches(".sim,.cover h1,.study .poster,.scroll,.address,.brand")
      ) {
        target.classList.toggle("playing", active);
      } else {
        if (active) target.classList.add("seen");
        target.toggleAttribute("data-paused-reveal", !active);
      }
    });
    document
      .querySelectorAll(
        ".about p,h2,.job,.study .row,.sim,.cover h1,.study .poster,.scroll,.address,.brand",
      )
      .forEach((el) => observer.observe(el));
    document
      .querySelectorAll<HTMLElement>(".social a,.actions > a")
      .forEach((a) => {
        a.addEventListener(
          "pointermove",
          (e) => {
            if (root.hasAttribute("data-still") || e.pointerType !== "mouse")
              return;
            const r = a.getBoundingClientRect();
            a.style.translate =
              (e.clientX - r.left - r.width / 2) *
                (a.closest(".actions") ? 0.055 : 0.18) +
              "px " +
              (e.clientY - r.top - r.height / 2) * 0.3 +
              "px";
          },
          { signal },
        );
        a.addEventListener(
          "pointerleave",
          () => {
            a.style.translate = "";
          },
          { signal },
        );
      });
    return () => {
      abort.abort();
      observer.disconnect();
      dimensions.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="progress" aria-hidden />;
}
export function SceneControl({ name }: { name: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="scene-control"
      aria-label={(paused ? "Resume " : "Pause ") + name + " simulation"}
      onClick={() => setPaused((v) => !v)}
      data-paused={paused}
    >
      <Icon name={paused ? "play" : "pause"} />
    </button>
  );
}
export function Contact() {
  const [message, setMessage] = useState("");
  const [flying, setFlying] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Email selected");
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".email span")!);
      const sel = getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    setFlying(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMessage("");
      setFlying(false);
    }, 2300);
  }
  return (
    <footer id="contact">
      <small>09 / Contact</small>
      <Heading text="Let’s build something." />
      <section className="address">
        <a className="email" href={"mailto:" + email}>
          <span>{email}</span> <Icon name="external" />
        </a>
        <button
          onClick={copy}
          className={flying ? "sent" : ""}
          aria-live="polite"
        >
          <svg
            className="plane"
            aria-hidden
            width="28"
            height="28"
            viewBox="0 0 32 32"
          >
            <path fill="#ff7041" d="M1 12 31 1 21 31 14 19 26 6 11 17Z" />
          </svg>
          {message || "Copy email"}
          {message === "Copied" && <Icon name="check" />}
        </button>
      </section>
      <div className="social">
        {Object.entries(profiles).map(([label, url]) => (
          <a key={label} href={url}>
            {label} <Icon name="external" />
          </a>
        ))}
        <a href="/gaurav-chauhan.pdf" download>
          Résumé <Icon name="download" />
        </a>
        <a href="#top">
          Back to top <Icon name="up" />
        </a>
      </div>
    </footer>
  );
}
export function Heading({ text }: { text: string }) {
  return (
    <h2 className="reveal">
      {text.split(" ").map((word, i) => (
        <span key={i} style={{ animationDelay: i * 90 + "ms" }}>
          {word}
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
