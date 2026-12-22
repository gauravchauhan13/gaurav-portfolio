"use client";
import { useEffect, useState } from "react";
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
    function paint() {
      frame = 0;
      const length = root.scrollHeight - innerHeight;
      progress.style.transform =
        "scaleX(" +
        Math.max(0, Math.min(1, scrollY / Math.max(1, length))) +
        ")";
      let active = -1;
      targets.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top < innerHeight * 0.34)
          active = i;
      });
      if (length - scrollY < 5) active = links.length - 1;
      links.forEach((a, i) => {
        if (active === i) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("scroll", schedule, { signal, passive: true });
    window.addEventListener("resize", schedule, { signal });
    paint();
    let count = 0,
      last = 0;
    document.querySelector<HTMLElement>(".brand")!.addEventListener(
      "click",
      (e) => {
        if (location.pathname !== "/" || e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        window.scrollTo({ top: 0 });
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
    window.addEventListener(
      "keydown",
      (e) => {
        if (
          e.ctrlKey ||
          e.metaKey ||
          e.altKey ||
          e.repeat ||
          e.target instanceof HTMLInputElement
        )
          return;
        if (e.shiftKey && e.key.toLowerCase() === "d")
          root.toggleAttribute("data-dev");
      },
      { signal },
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting || target.classList.contains("sim")) {
            if (target.classList.contains("sim")) {
              target.classList.toggle("playing", isIntersecting);
            } else {
              target.classList.add("seen");
              observer.unobserve(target);
            }
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("h2,.job,.study .row,.sim")
      .forEach((el) => observer.observe(el));
    document.querySelectorAll<HTMLElement>(".social a").forEach((a) => {
      a.addEventListener(
        "pointermove",
        (e) => {
          if (root.hasAttribute("data-still") || e.pointerType !== "mouse")
            return;
          const r = a.getBoundingClientRect();
          a.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.18 +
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
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="progress" aria-hidden />;
}
export function Contact() {
  const [message, setMessage] = useState("");
  const [flying, setFlying] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied ✓");
    } catch {
      setMessage("Select email to copy");
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(".email")!);
      const sel = getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
    setFlying(true);
    setTimeout(() => {
      setMessage("");
      setFlying(false);
    }, 2300);
  }
  return (
    <footer id="contact">
      <small>07 / Contact</small>
      <Heading text="Let’s build something." />
      <section className="address">
        <a className="email" href={"mailto:" + email}>
          {email} ↗
        </a>
        <button
          onClick={copy}
          className={flying ? "sent" : ""}
          aria-live="polite"
        >
          <svg aria-hidden width="28" height="28" viewBox="0 0 32 32">
            <path fill="#ff7041" d="M1 12 31 1 21 31 14 19 26 6 11 17Z" />
          </svg>
          {message || "Copy email"}
        </button>
      </section>
      <div className="social">
        {Object.entries(profiles).map(([label, url]) => (
          <a key={label} href={url}>
            {label} ↗
          </a>
        ))}
        <a href="/gaurav-chauhan.pdf" download>
          Résumé ↓
        </a>
        <a href="#top">Back to top ↑</a>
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
