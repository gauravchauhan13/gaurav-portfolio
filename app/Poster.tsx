import { projects } from "./data";

// Draw the pixel grid with two paths instead of a DOM node per cell.
const grid = Array.from(
  { length: 11 },
  (_, n) => `M40 ${10 + n * 16}h160M${40 + n * 16} 10v160`,
).join("");
const pixels = Array.from({ length: 100 }, (_, k) =>
  (k * k) % 19 < k / 10
    ? `M${40 + (k % 10) * 16} ${10 + Math.floor(k / 10) * 16}h16v16h-16Z`
    : "",
).join("");

export function Poster({
  index,
  ribbon = false,
}: {
  index: number;
  ribbon?: boolean;
}) {
  const p = projects[index];
  const i = p.scene;
  return (
    <div className="poster" aria-hidden style={{ background: p.color }}>
      {!ribbon && <small>GC / {String(index + 1).padStart(2, "0")}</small>}
      <svg
        viewBox="0 0 240 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        {i === 9 && (
          <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="3">
            <rect
              x="42"
              y="21"
              width="124"
              height="138"
              rx="10"
              fill="#fffaf0"
            />
            {[44, 68, 92, 116, 140].map((y) => (
              <path key={y} d={"M34 " + y + "h18"} />
            ))}
            <path d="M68 54h76M68 70h56M68 86h70" />
            <g transform="rotate(-8 160 118)">
              <rect
                x="109"
                y="88"
                width="98"
                height="66"
                rx="8"
                fill="#bcf1da"
              />
              <path
                className="verified"
                pathLength="100"
                strokeWidth="6"
                d="m137 120 14 14 30-30"
              />
            </g>
          </g>
        )}
        {i === 8 && (
          <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 69h24m-31 18h22m-13 18h23" />
            <rect
              x="48"
              y="39"
              width="151"
              height="103"
              rx="10"
              fill="#fffaf0"
            />
            <path d="m50 44 73 54 73-54M52 137l52-53m39 0 52 53" />
            <circle cx="178" cy="119" r="34" fill={p.color} />
            <path
              className="verified"
              pathLength="100"
              d="m161 119 12 12 23-26"
              strokeWidth="6"
            />
          </g>
        )}
        {i === 0 && (
          <g strokeLinejoin="round">
            {[-42, -34, -26, -18, 0, 18, 26, 34, 42].map((offset) => (
              <path
                key={offset}
                className={offset === 0 ? "lane" : undefined}
                strokeWidth={offset === 0 ? 4 : 2.5}
                strokeDasharray={offset === 0 ? "14 9" : undefined}
                d={`M${52 + offset} 171 C${59 + offset * 0.72} 105 ${212 + offset * 0.7} 126 ${173 + offset * 0.55} 77 S${61 + offset * 0.25} 43 ${126 + offset * 0.12} 8`}
              />
            ))}
          </g>
        )}
        {i === 1 && (
          <g className="pulse">
            {[0, 1, 2, 3, 4].map((k) => (
              <path
                key={k}
                pathLength={100}
                style={{ animationDelay: -k * 0.13 + "s" }}
                transform={"translate(0 " + k * 12 + ")"}
                d="M5 73H46L58 48L70 92L89 18L108 110L122 65L132 73H167L183 50L197 73H235"
              />
            ))}
          </g>
        )}
        {i === 2 &&
          Array.from({ length: 8 }, (_, k) => (
            <path
              key={k}
              className="alert-layer"
              style={{ animationDelay: -k * 0.14 + "s" }}
              transform={"translate(" + k * 6 + " " + k * 4 + ")"}
              fill={p.color}
              d="M95 9L169 143H21Z M91 60H99V104H91Z M91 114H99V122H91Z"
            />
          ))}
        {i === 3 && (
          <polyline
            className="spiral"
            strokeWidth="3"
            points={Array.from({ length: 600 }, (_, k) =>
              [
                Math.round(1200 + (Math.cos(k / 10) * k * 10) / 7) / 10,
                Math.round(900 + (Math.sin(k / 10) * k * 10) / 7) / 10,
              ].join(","),
            ).join(" ")}
          />
        )}
        {i === 4 && (
          <>
            <path d={pixels} fill="currentColor" stroke="none" />
            <path d={grid} strokeWidth="1" />
          </>
        )}
        {i === 4 && (
          <g className="scanner" visibility="hidden">
            <path d="M31 11h178" strokeWidth="4" />
            <path d="M25 5l8 6-8 6zm190 0-8 6 8 6z" fill="currentColor" />
          </g>
        )}
        {i === 5 && (
          <g strokeWidth="3">
            {Array.from({ length: 6 }, (_, k) => (
              <rect
                key={k}
                x={48 + k * 10}
                y={31 - k * 4}
                width="93"
                height="139"
                rx="15"
                fill={p.color}
              />
            ))}
            <path d="M131 21h26M136 139h17" />
            <path className="shackle" d="M130 91V66a14 14 0 0 1 28 0v11" />
            <rect x="122" y="77" width="44" height="32" rx="5" fill={p.color} />
            <path d="M144 89v9" strokeWidth="5" />
          </g>
        )}
        {i === 6 && (
          <g strokeWidth="2.6">
            {Array.from({ length: 7 }, (_, k) => (
              <ellipse
                key={k}
                cx="110"
                cy={143 - k * 13}
                rx="76"
                ry="28"
                fill={p.color}
              />
            ))}
            <g className="coin">
              <ellipse cx="110" cy="52" rx="76" ry="28" fill={p.color} />
              <ellipse cx="110" cy="52" rx="55" ry="17" />
            </g>
            <path
              className="spark"
              d="M190 5v16m-8-8h16M202 39v31m-15-16h30"
              strokeWidth="4"
            />
          </g>
        )}
        {i === 7 && (
          <g strokeLinejoin="round" strokeWidth="3">
            {[50, 26, 2].map((offset) => (
              <path
                key={offset}
                transform={`translate(0 ${offset})`}
                fill={p.color}
                d="M21 60 120 10 219 60 120 110Z"
              />
            ))}
            <path
              className="verified"
              pathLength="100"
              d="m85 58 24 14 44-27"
              strokeWidth="8"
            />
          </g>
        )}
      </svg>
      {!ribbon && <b>{String(index + 1).padStart(2, "0")}</b>}
    </div>
  );
}
