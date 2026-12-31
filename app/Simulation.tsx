import { Instrument } from "./Lab";
import { SceneControl } from "./Chrome";
import { captions, diagramLabels, projects, sceneNames } from "./data";
export function Simulation({ index }: { index: number }) {
  const i = projects[index].scene;
  const ExtraScene = [
    TapTrace,
    ImageScan,
    OfflineTap,
    Spending,
    FrozenSplit,
    MailReview,
    FolioReview,
  ][i - 3];
  return (
    <figure className={"sim scene" + i}>
      <svg
        viewBox="0 0 420 212"
        role="img"
        aria-label={captions[i]}
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
      >
        {ExtraScene ? (
          <ExtraScene />
        ) : i === 0 ? (
          <>
            <g stroke="none">
              <path fill="#ffba81" d="M0 0H420V212H0Z" />
              <circle cx="281" cy="44" r="27" fill="#fff4bd" />
              <path
                fill="#806c68"
                d="M0 32 50 20 116 56 162 41 220 62 300 40 330 46 397 23 420 44V212H0Z"
              />
              <path
                fill="#454938"
                d="M0 43 35 59 65 48 108 63H280L353 46 406 53 420 44V212H0Z"
              />
              <path fill="#303237" d="M0 212 182 63H236L420 212Z" />
              <path
                stroke="#ffd8ad"
                strokeWidth="3"
                d="M12 212 184 63M400 212 233 63"
              />
              <path
                stroke="#222"
                strokeWidth="3"
                d="M58 11V108M48 19H68M117 40V86M312 34V86M382 4V116M368 12H395"
              />
              <path
                stroke="#222"
                strokeWidth="1"
                d="M0 18Q42 27 58 19Q81 45 117 40L175 63M382 12Q340 41 312 37L241 63"
              />
              <path fill="#151515" d="M0 192Q200 178 420 192V212H0Z" />
            </g>
            <path
              stroke="#fff9e9"
              strokeDasharray="12 9"
              d="M208 66V189"
              className="divider"
            />
            {[0, 1, 2].map((k) => (
              <g key={k} className={"box b" + k}>
                <path fill="#141412" d="M-18 0-5-7 12-4 19 4 2 9-14 6Z" />
                <rect stroke="#ff9466" x="-27" y="-17" width="54" height="34" />
              </g>
            ))}
            <g className="pin">
              <path
                d="M254 139Q215 100 234 80A27 27 0 1 1 274 116Z"
                fill="#ff692e"
              />
              <circle cx="254" cy="99" r="9" fill="#fff" />
            </g>
            <text x="74" y="22">
              Frames
            </text>
            <text x="285" y="22">
              1 repair
            </text>
          </>
        ) : i === 1 ? (
          <>
            {["Risk rules", "Isolation Forest"].map((label, j) => (
              <g key={label}>
                <path
                  d={
                    j
                      ? "M22 105H70L134 164H274L340 105H396"
                      : "M22 105H70L134 46H274L340 105H396"
                  }
                />
                <text x="204" textAnchor="middle" y={j ? 195 : 30}>
                  {label}
                </text>
                {[0, 1, 2, 3].map((n) => (
                  <circle
                    key={n}
                    className={j ? "particle lower" : "particle"}
                    r={n === 2 ? 8 : 5}
                    fill={n === 2 ? "#ff591e" : "#1a1a19"}
                    style={{ animationDelay: -n * 0.92 + "s" }}
                  />
                ))}
              </g>
            ))}
            <text x="15" y="86">
              Event
            </text>
            <text x="335" y="86">
              Score
            </text>
            <circle cx="70" cy="105" r="8" fill="white" />
            <circle cx="340" cy="105" r="8" fill="white" />
          </>
        ) : (
          <>
            <text x="20" y="32">
              Incident
            </text>
            <text x="158" y="32">
              FAISS
            </text>
            <text x="290" y="32">
              Matches
            </text>
            <path
              d="M50 113 150 68 222 106 144 159 50 113 222 106 190 170 150 68M222 106 334 77M222 106 334 155"
              strokeDasharray="6 5"
              className="connections"
            />
            {[
              [50, 113],
              [150, 68],
              [222, 106],
              [144, 159],
              [190, 170],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="9" fill="#242521" />
            ))}
            <g className="lens">
              <circle
                cx="50"
                cy="113"
                r="22"
                strokeWidth="5"
                stroke="#b33711"
              />
              <path d="M66 129l15 15" strokeWidth="6" stroke="#b33711" />
            </g>
            {[46, 126].map((v, k) => (
              <g
                key={v}
                className="report"
                style={{ animationDelay: k * 0.22 + "s" }}
              >
                <rect x="305" y={v} width="76" height="62" fill="#fffaf0" />
                <path d={`M316 ${v + 16}h50m-50 12h35m-35 12h45`} />
              </g>
            ))}
          </>
        )}
      </svg>
      <Instrument scene={i} />{" "}
      <figcaption>
        <span>Illustrative simulation · {sceneNames[i]}</span>
        <SceneControl name={sceneNames[i]} />
      </figcaption>
    </figure>
  );
}

function TapTrace() {
  const [tips, signal] = diagramLabels.motor;
  return (
    <>
      <text x="80" y="29" textAnchor="middle">
        {tips}
      </text>
      <text x="282" y="29" textAnchor="middle">
        {signal}
      </text>
      <path
        d="M23 70V53H42M119 53H138V70M23 163V180H42M119 180H138V163"
        strokeWidth="3"
      />
      <path d="M80 76V157" strokeDasharray="4 5" />
      {[76, 157].map((y, j) => (
        <g key={y} className={j ? "tip bottomTip" : "tip"}>
          <path
            d={j ? "M32 174L80 157" : "M32 89L80 76"}
            strokeWidth="18"
            strokeLinecap="round"
            stroke="#253624"
          />
          <circle cx="80" cy={y} r="10" fill="#ff793e" />
          <circle cx="80" cy={y} r="16" stroke="#486337" />
        </g>
      ))}
      <path d="M162 60V177H404" strokeWidth="2.5" />
      <path
        d="M162 79H403M162 122H403M162 165H403"
        strokeDasharray="3 5"
        opacity=".35"
      />
      {[0, 1, 2, 3].map((n) => (
        <g key={n} transform={`translate(${162 + n * 60},0)`}>
          <path
            d="M0 79C15 79 15 165 30 165S45 79 60 79"
            stroke="#315329"
            strokeWidth="4"
          />
          <circle cx="30" cy="165" r="5" fill="#ff793e" />
        </g>
      ))}
      <g className="traceHead">
        <path d="M162 61V176" stroke="#ba4519" />
        <circle className="tracePoint" cx="162" cy="79" r="7" fill="#ff793e" />
      </g>
    </>
  );
}

function ImageScan() {
  const [image, generated, real] = diagramLabels.detector;
  return (
    <>
      <text x="92" y="29" textAnchor="middle">
        {image}
      </text>
      <rect x="15" y="48" width="156" height="133" rx="5" fill="#fff9f0" />
      <circle cx="120" cy="87" r="21" fill="#ff713c" />
      <path d="M16 153L61 91L98 142L124 115L170 160V180H16Z" fill="#2c2530" />
      <path d="M16 156L57 124L104 166L141 145L170 162V180H16Z" fill="#e591af" />
      <g className="scanBeam">
        <path d="M11 51H175" stroke="#b42354" strokeWidth="4" />
        <path d="M11 55H175" stroke="#fff" />
      </g>
      <path d="M187 113H217M206 102L217 113L206 124" strokeWidth="3" />
      {[generated, real].map((label, j) => (
        <g key={label} transform={`translate(238,${j ? 141 : 66})`}>
          <text>{label}</text>
          <rect y="12" width="165" height="18" fill="#fff9f0" />
          <rect
            className="scoreFill"
            y="12"
            width={j ? 114 : 51}
            height="18"
            fill={j ? "#302333" : "#ff703b"}
          />
        </g>
      ))}
    </>
  );
}

function OfflineTap() {
  const [offline, tap] = diagramLabels.calix;
  return (
    <>
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M34 84Q76 45 118 84M48 99Q76 73 104 99M62 113Q76 100 90 113" />
        <circle cx="76" cy="126" r="4" fill="currentColor" />
        <path
          className="disconnect"
          pathLength="1"
          d="M41 55L114 128"
          stroke="#b33315"
          strokeWidth="7"
        />
      </g>
      <text x="76" y="161" textAnchor="middle">
        {offline}
      </text>
      <rect x="158" y="12" width="104" height="188" rx="18" fill="#292435" />
      <rect x="165" y="19" width="90" height="174" rx="13" fill="#fffbf2" />
      <path d="M197 29H223M198 184H222" strokeWidth="5" strokeLinecap="round" />
      <circle cx="210" cy="90" r="29" fill="#d4caef" />
      <path
        className="confirmed"
        pathLength="1"
        d="M194 90L205 101L227 78"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      <rect x="180" y="139" width="60" height="24" rx="12" fill="#b7a3f0" />
      <circle
        className="tapWave"
        cx="210"
        cy="151"
        r="22"
        stroke="#b43c18"
        strokeWidth="3"
      />
      <path d="M231 151H345V125" strokeDasharray="4 5" />
      <g className="tapCursor">
        <path
          d="M210 151L251 163L236 170L249 187L238 194L226 177L218 190Z"
          fill="#ff763c"
        />
      </g>
      <text x="345" y="112" textAnchor="middle">
        {tap}
      </text>
    </>
  );
}

function Spending() {
  const [title, chart, ...items] = diagramLabels.spendly;
  const colors = ["#f9713c", "#a897ea", "#b3d080"];
  const shares = [50, 30, 20];
  return (
    <>
      <text x="92" y="28" textAnchor="middle">
        {title}
      </text>
      <text x="313" y="28" textAnchor="middle">
        {chart}
      </text>
      {items.map((name, j) => (
        <g key={name} transform={`translate(16,${49 + j * 50})`}>
          <path
            d={`M148 19H179L217 ${69 - j * 50}H230`}
            strokeDasharray="4 4"
          />
          <rect width="148" height="38" rx="5" fill="#fffcf4" />
          <circle cx="17" cy="19" r="7" fill={colors[j]} />
          <text x="33" y="25">
            {name}
          </text>
          <text x="137" y="25" textAnchor="end">
            {shares[j]}
          </text>
          <g transform={`translate(164,19)`}>
            <circle
              className="transfer"
              cx="0"
              cy="0"
              r="6"
              fill={colors[j]}
              style={
                {
                  animationDelay: j * 0.65 + "s",
                  "--rise": 50 - j * 50 + "px",
                } as React.CSSProperties
              }
            />
          </g>
        </g>
      ))}
      <g transform="rotate(-90 313 118)" strokeWidth="33">
        <circle cx="313" cy="118" r="55" stroke="#fffcf4" />
        {shares.map((value, j) => (
          <circle
            key={value}
            className="slice"
            cx="313"
            cy="118"
            r="55"
            pathLength="100"
            stroke={colors[j]}
            strokeDasharray={`${value - 1} ${101 - value}`}
            strokeDashoffset={
              -shares.slice(0, j).reduce((sum, v) => sum + v, 0)
            }
            style={{ animationDelay: j * 0.65 + "s" }}
          />
        ))}
      </g>
      <text x="313" y="125" textAnchor="middle" fontSize="23">
        100
      </text>
    </>
  );
}

function MailReview() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path strokeDasharray="3 6" d="M70 94H350" />
      <circle className="mail-step" cx="70" cy="94" r="5" fill="currentColor" />
      {diagramLabels.mail.map((title, k) => (
        <g key={title} transform={"translate(" + (70 + k * 140) + " 94)"}>
          <circle r="49" fill={k === 2 ? "#8bdac6" : "#fffaf0"} />
          {k === 0 ? (
            <g transform="translate(0 5)">
              <path
                className="mail-flap"
                d="M-26-15 0-34 26-15Z"
                fill="#72c8b3"
              />
              <g className="mail-paper">
                <rect
                  x="-20"
                  y="-27"
                  width="40"
                  height="38"
                  rx="3"
                  fill="white"
                />
                <path d="M-12-20h24m-24 6h14" />
              </g>
              <path
                fill="#8bdac6"
                d="M-26-15 0 3 26-15V16Q26 19 23 19H-23Q-26 19-26 16Z"
              />
              <path d="M-24 17-6-1M24 17 6-1" />
            </g>
          ) : k === 1 ? (
            <g>
              <path d="M-20-27H9L21-15V27H-20Z" fill="white" />
              <path d="M9-27V-15H21" fill="#8bdac6" />
              <path
                className="mail-ink"
                pathLength="100"
                d="M-12-13H2M-12-4H12M-12 5H12M-12 14H3"
              />
              <g className="mail-pen">
                <path d="M4 14 7 4 26-15 33-8 14 11Z" fill="#ffae72" />
                <path d="m22-11 7 7M7 4l7 7" />
              </g>
            </g>
          ) : (
            <g>
              <path
                className="review-eye"
                fill="#fffaf0"
                d="M-31 0Q0-39 31 0Q0 39-31 0Z"
              />
              <g className="review-pupil">
                <circle r="11" fill="currentColor" />
                <circle r="3" fill="#fff" stroke="none" cx="3" cy="-4" />
              </g>
              <circle
                className="review-ring"
                r="41"
                pathLength="100"
                strokeWidth="3"
              />
            </g>
          )}
          <text y="78" textAnchor="middle">
            {title}
          </text>
        </g>
      ))}
    </g>
  );
}
function FrozenSplit() {
  const [original, imported, ...groups] = diagramLabels.researchforge;
  const colors = ["#8ae1ba", "#a897ea", "#ff805c"];
  return (
    <>
      <text x="16" y="32">
        {original}
      </text>
      <text x="16" y="145">
        {imported}
      </text>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${126 + i * 28},0)`}>
          <path d="M0 44V120" strokeDasharray="3 5" />
          {[15, 128].map((y) => (
            <rect
              key={y}
              x="-11"
              y={y}
              width="22"
              height="22"
              rx="4"
              fill={colors[i < 6 ? 0 : i < 8 ? 1 : 2]}
            />
          ))}
          <circle
            className="splitDot"
            cy="82"
            r="4"
            fill="currentColor"
            style={{ animationDelay: i * 0.12 + "s" }}
          />
        </g>
      ))}
      {groups.map((label, i) => (
        <g key={label} transform={`translate(${[22, 150, 316][i]},182)`}>
          <circle r="7" fill={colors[i]} />
          <text x="15" y="6">
            {label} · {[6, 2, 2][i]}
          </text>
        </g>
      ))}
    </>
  );
}

function FolioReview() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="32" y="21" width="140" height="170" rx="10" fill="#fffdf6" />
      <path d="M52 45h77" strokeWidth="6" />
      <rect
        x="48"
        y="86"
        width="104"
        height="16"
        rx="3"
        fill="#ffd581"
        stroke="none"
      />
      {[66, 80, 94, 108, 122, 150, 164].map((y) => (
        <path key={y} d={"M52 " + y + "h" + (y === 122 ? 54 : 96)} />
      ))}
      <path d="M183 105h50m-10-10 10 10-10 10" strokeDasharray="4 5" />
      <rect
        x="253"
        y="48"
        width="136"
        height="105"
        rx="12"
        fill="#efb6c0"
        transform="rotate(6 321 101)"
      />
      <rect x="245" y="54" width="136" height="105" rx="12" fill="#fffdf6" />
      <path d="M266 117h86m-86 14h54" />
      <g className="folio-mark">
        <rect x="48" y="86" width="104" height="16" rx="3" fill="#ffd581" />
        <path d="M53 94h94" />
      </g>
    </g>
  );
}
