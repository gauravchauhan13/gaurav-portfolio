"use client";
import { Icon } from "./Icon";
import { bio, portraitSet, portraitSizes } from "./data";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function Avatar() {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const face = ref.current!;
    let frame = 0;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      face.toggleAttribute("data-visible", visible);
    });
    observer.observe(face);
    function follow(event: PointerEvent) {
      if (
        event.pointerType !== "mouse" ||
        !visible ||
        frame ||
        document.documentElement.hasAttribute("data-still")
      )
        return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = face.getBoundingClientRect();
        const dx = (event.clientX - r.left - r.width * 0.52) / r.width,
          dy = (event.clientY - r.top - r.height * 0.4) / r.height;
        const norm = Math.max(0.5, Math.hypot(dx, dy));
        face.style.setProperty(
          "--look",
          "translate(" +
            ((dx / norm) * 9 + 4) +
            "px," +
            (dy / norm) * 5 +
            "px)",
        );
      });
    }
    const center = () => face.style.removeProperty("--look");
    document.addEventListener("pointerleave", center);
    document.addEventListener("pointermove", follow, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerleave", center);
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", follow);
    };
  }, []);
  return (
    <button
      ref={ref}
      className="portrait"
      type="button"
      aria-label="Say hello to Gaurav"
      onClick={(e) => e.currentTarget.toggleAttribute("data-happy")}
    >
      <picture>
        <source type="image/avif" srcSet={portraitSet} sizes={portraitSizes} />
        <Image
          unoptimized
          loading="eager"
          decoding="async"
          fetchPriority="high"
          src="/portrait.webp"
          onLoad={() => ref.current?.setAttribute("data-loaded", "")}
          width={1302}
          height={1208}
          sizes="(max-width:700px) 72vw, 42vw"
          alt="Gaurav Chauhan wearing glasses and a black hoodie"
        />
      </picture>
      <svg className="eyes" viewBox="0 0 460 312" aria-hidden>
        <defs>
          <clipPath id="eyes">
            <path d="M98 131Q105 94 151 80Q186 79 179 130Q177 144 167 154L127 161Q107 155 98 131M302 85Q310 51 348 58Q381 65 367 124L355 138L321 141Q303 138 302 85" />
          </clipPath>
        </defs>
        <g clipPath="url(#eyes)">
          <path fill="#efd3b7" d="M90 45H380V165H90Z" />
          <g className="gaze" fill="#211b18">
            {[
              [136, 116],
              [325, 96],
            ].map(([x, y]) => (
              <g key={x}>
                <ellipse cx={x} cy={y} rx="20" ry="37" />
                <ellipse cx={x - 8} cy={y - 10} rx="6" ry="13" fill="#fff1dd" />
              </g>
            ))}
          </g>
        </g>
        <g className="lids" fill="#ecaa77">
          <path d="M93 136Q102 84 162 73Q203 97 170 158L119 167Z M299 84Q320 30 375 80L367 132L321 146Q294 123 299 84" />
          <path
            d="M101 125Q136 147 175 108M306 99Q336 120 370 88"
            stroke="#261811"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
        <g className="grin">
          <path fill="#472223" d="M204 252Q262 260 315 241Q274 301 204 252" />
          <path fill="#fff6df" d="M218 256Q258 259 304 247Q273 268 230 263" />
          <path fill="#e77a65" d="M239 270Q258 256 283 267Q266 280 239 270" />
        </g>
      </svg>
    </button>
  );
}
export function Badge() {
  const [flipped, flip] = useState(false);
  return (
    <div className="strap">
      <button
        className="id"
        aria-label={flipped ? "Show student ID" : "Flip student ID"}
        aria-describedby="flip-hint"
        aria-pressed={flipped}
        onClick={(e) => {
          const b = e.currentTarget;
          if (!b.hasAttribute("data-dragged") || e.detail === 0)
            flip((v) => !v);
        }}
      >
        <span className="front" aria-hidden={flipped}>
          <small>GC / Student ID</small>
          <Image
            unoptimized
            src="/portrait-640.avif"
            width={1302}
            height={1208}
            sizes="250px"
            alt=""
          />
          <b>Gaurav Chauhan</b>
          <small>UPES • AI/ML</small>
        </span>
        <span className="back" aria-hidden={!flipped}>
          <small>Dehradun · UPES</small>
          <b>B.Tech · CSE</b>
          <span>Artificial intelligence &amp; machine learning</span>
          <span>{bio.interest}</span>
          <strong>{bio.message}</strong>
        </span>
      </button>
      <small className="hint" id="flip-hint">
        <span className="drag-hint">Drag sideways or </span>tap to flip{" "}
        <Icon name="reset" />
      </small>
    </div>
  );
}
