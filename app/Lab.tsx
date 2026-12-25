"use client";
import { useState } from "react";
import { lab, previews, reports } from "./data";
import { Heading } from "./Chrome";
import { Icon } from "./Icon";

const money = (n: number) => "₹" + n.toLocaleString("en-IN");
function Decision({ amount, count }: { amount: number; count: number }) {
  const reason = Number(amount >= 10000) + 2 * Number(count >= 4);
  return (
    <output data-alert={!!reason}>
      <strong>{lab.alerts[Number(!!reason)]}</strong>
      {lab.reasons[reason]}
    </output>
  );
}
export function Lab() {
  const [amount, setAmount] = useState(8500),
    [count, setCount] = useState(2);
  return (
    <section className="wrap" id="lab">
      <div>
        <small>05 / FraudPulse</small>
        <Heading text={lab.title} />
        <h3>{lab.prompt}</h3>
        <p>{lab.description}</p>
        <p>{lab.notice}</p>
        {/* Native navigation initializes document-level motion observers. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/work/fraudpulse">
          FraudPulse <Icon name="right" />
        </a>
      </div>
      <div className="console">
        <Decision amount={amount} count={count} />
        <label>
          {lab.amount} <b>{money(amount)}</b>
          <input
            type="range"
            min="500"
            max="20000"
            step="500"
            value={amount}
            onChange={(e) => setAmount(e.target.valueAsNumber)}
          />
        </label>
        <label>
          {lab.count} <b>{count}</b>
          <input
            type="range"
            min="1"
            max="8"
            value={count}
            onChange={(e) => setCount(e.target.valueAsNumber)}
          />
        </label>
      </div>
    </section>
  );
}

export function Instrument({ scene }: { scene: number }) {
  const [index, set] = useState(0),
    [query, filter] = useState("");
  const hits = reports.filter((line) =>
    line.toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (scene === 1) {
    const [, amount, count] = lab.payments[index];
    return (
      <div className="payments">
        <div>
          {lab.payments.map(([title, value, frequency], i) => (
            <button
              key={title}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              {title}
              <b>{money(value)}</b>
              <span>{frequency} / min</span>
            </button>
          ))}
        </div>
        <Decision amount={amount} count={count} />
        {/* Native navigation initializes document-level motion observers. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#lab">
          Try the rules in The Lab <Icon name="right" />
        </a>
      </div>
    );
  }
  if (scene === 2)
    return (
      <div className="reports">
        <label>
          {previews.incident}
          <input
            type="text"
            value={query}
            onChange={(e) => filter(e.target.value)}
          />
        </label>
        <div aria-live="polite">
          {hits.length
            ? hits.map((line) => <div key={line}>{line}</div>)
            : previews.empty}
        </div>
      </div>
    );
  if (scene === 7)
    return (
      <div className="splitTest">
        <button aria-pressed={!!index} onClick={() => set(1 - index)}>
          {index ? previews.restore : previews.split}
        </button>
        <b aria-live="polite">{index ? previews.mismatch : previews.match}</b>
      </div>
    );
  if (scene === 4)
    return (
      <div className="splitTest">
        <button aria-pressed={!!index} onClick={() => set(1 - index)}>
          {previews.change}
        </button>
        <span aria-live="polite">
          {previews.images[index]} · {previews.detector}
        </span>
      </div>
    );
  if (scene === 0)
    return (
      <div className="route">
        <label>
          {previews.trace}
          <input
            type="range"
            min="0"
            max="100"
            value={index}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
        </label>
        <svg
          viewBox="0 0 210 72"
          role="img"
          aria-label={previews.map}
          fill="none"
        >
          <path
            stroke="#cdd7e8"
            strokeWidth="10"
            d="M0 8H210M32 0V73M60 0V72M0 63H210M117 0V72M140 0L170 72M167 20L210 48"
          />
          <path stroke="#c43b10" strokeWidth="3" d="M5 52H84V26H200" />
          <circle
            cx="124"
            cy="26"
            r="7"
            stroke="white"
            strokeWidth="2"
            fill="#ff5722"
          />
          <circle
            r="5"
            fill="var(--ink)"
            cx={
              index < 40
                ? 5 + (index * 79) / 40
                : index < 53
                  ? 84
                  : 84 + ((index - 53) * 116) / 47
            }
            cy={index < 40 ? 52 : index < 53 ? 52 - (index - 40) * 2 : 26}
          />
        </svg>
      </div>
    );
  return null;
}
