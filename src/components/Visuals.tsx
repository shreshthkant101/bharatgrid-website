import type { CSSProperties } from "react";

/* Illustrations for the corporate pages. Each one draws something the company actually does (event detection,
 * alerts that wait for signal, anonymous training data, recorded operations), never a made-up result.
 * They are decorative to assistive technology: the words beside each one carry the meaning. */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const mono = { fontFamily: "var(--font-mono)" } as CSSProperties;

/* ------------------------------------------------------------------ home hero */

const NODES = [
  { label: "Sensing", x: 120, y: 120, d: "M120 120 H240 V240 H320" },
  { label: "Weak networks", x: 520, y: 80, d: "M520 80 V160 H320 V240" },
  { label: "Privacy", x: 80, y: 360, d: "M80 360 H160 V280 H280 V240 H320" },
  { label: "Operations", x: 480, y: 400, d: "M480 400 V320 H400 V240 H320" },
  { label: "People", x: 200, y: 440, d: "M200 440 V400 H320 V240" },
];

/** The capabilities the company is building, joined into one system, pointing at the direction it is heading. */
export function SignalGrid({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 480" className={className} aria-hidden="true" focusable="false" data-anim="">
      <defs>
        <pattern id="sg-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="1.3" fill="rgb(255 255 255 / 0.16)" />
        </pattern>
        <radialGradient id="sg-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0.55" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="sg-mask">
          <rect width="640" height="480" fill="url(#sg-fade)" />
        </mask>
        <radialGradient id="sg-glow">
          <stop offset="0" stopColor="var(--color-mint)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--color-mint)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="url(#sg-dots)" mask="url(#sg-mask)" />
      <circle cx="320" cy="240" r="120" fill="url(#sg-glow)" className="loop-breathe" style={v({ "--dur": "5s" })} />

      {/* traces */}
      {NODES.map((n, i) => (
        <g key={n.label}>
          <path d={n.d} fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.2" />
          <path
            d={n.d}
            pathLength={100}
            fill="none"
            stroke="var(--color-mint)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 200"
            strokeDashoffset="10"
            className="loop-travel"
            style={v({ "--to": -100, "--dur": `${3.6 + i * 0.5}s`, "--d": `${i * 0.7}s` })}
          />
        </g>
      ))}
      {/* the direction: dashed, because it is not built yet */}
      <path d="M320 240 H560" fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1.2" strokeDasharray="4 6" />
      <path
        d="M320 240 H560"
        pathLength={100}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="8 200"
        strokeDashoffset="8"
        className="loop-travel"
        style={v({ "--to": -100, "--dur": "3.2s", "--d": "1.4s" })}
      />

      {/* capability nodes */}
      {NODES.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="10" fill="var(--color-mint)" opacity="0.5" className="loop-ping" style={v({ "--dur": "3.2s", "--d": `${i * 0.6}s` })} />
          <circle cx={n.x} cy={n.y} r="6" fill="var(--color-night)" stroke="var(--color-mint)" strokeWidth="1.6" />
          <text x={n.x + 14} y={n.y - 12} fontSize="13" fill="rgb(255 255 255 / 0.82)">
            {n.label}
          </text>
        </g>
      ))}

      {/* the company at the centre */}
      <g>
        <rect x="302" y="222" width="36" height="36" fill="var(--color-mint)" transform="rotate(45 320 240)" />
        <rect x="313" y="233" width="14" height="14" fill="var(--color-night)" transform="rotate(45 320 240)" />
      </g>

      {/* where it is heading */}
      <g>
        <circle cx="568" cy="240" r="14" fill="none" stroke="rgb(255 255 255 / 0.5)" strokeDasharray="3 4" />
        <circle cx="568" cy="240" r="4" fill="var(--color-accent)" />
        <text x="568" y="278" textAnchor="middle" fontSize="10.5" letterSpacing="1.4" fill="rgb(255 255 255 / 0.55)" style={mono}>
          DIRECTION
        </text>
        <text x="568" y="296" textAnchor="middle" fontSize="13" fill="rgb(255 255 255 / 0.82)">
          Infrastructure
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ sensing */

/** A deterministic, sensor-like trace: everyday jolts, one impact, then the stillness of a stopped vehicle. */
function trace() {
  const pts: string[] = [];
  for (let x = 0; x <= 320; x += 4) {
    let y = 92 + Math.sin(x * 0.21) * 6 + Math.sin(x * 0.53 + 1) * 4 + Math.sin(x * 1.7) * 2;
    if (x === 72) y = 70; // a pothole
    if (x === 76) y = 108;
    if (x >= 176 && x <= 196) y = [92, 44, 18, 150, 132, 60][(x - 176) / 4];
    if (x > 196 && x < 232) y = 92 + Math.sin(x * 0.9) * (232 - x) * 0.6;
    if (x >= 232) y = 92 + Math.sin(x * 0.8) * 1.2;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}
const TRACE = trace();

/** Motion sensors over a few seconds: a pothole (ignored), an impact, then the vehicle at rest and a countdown. */
export function SensingViz({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" className={className} aria-hidden="true" focusable="false" data-anim="">
      <line x1="0" y1="92" x2="320" y2="92" stroke="var(--color-line-strong)" strokeWidth="1" />
      <line x1="0" y1="40" x2="320" y2="40" stroke="var(--color-accent)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 4" />
      <text x="0" y="33" fontSize="9.5" letterSpacing="1" fill="var(--color-muted)" style={mono}>
        IMPACT LEVEL
      </text>
      <path className="draw" pathLength={1} d={TRACE} fill="none" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" style={v({ "--len": 1 })} />
      {/* the pothole, recognised and ignored */}
      <g className="pop" style={v({ "--d": "500ms" })}>
        <circle cx="74" cy="90" r="11" fill="none" stroke="var(--color-muted)" strokeDasharray="2 3" />
        <text x="74" y="132" textAnchor="middle" fontSize="9.5" fill="var(--color-muted)" style={mono}>
          POTHOLE
        </text>
      </g>
      {/* the impact */}
      <g className="pop" style={v({ "--d": "1000ms" })}>
        <circle cx="184" cy="18" r="9" fill="var(--color-accent)" opacity="0.25" className="loop-ping" style={v({ "--dur": "2.6s" })} />
        <circle cx="184" cy="18" r="4" fill="var(--color-accent)" />
        <text x="196" y="22" fontSize="9.5" fill="var(--color-accent-ink)" style={mono}>
          IMPACT
        </text>
      </g>
      {/* at rest, then a countdown the person can cancel */}
      <g className="pop" style={v({ "--d": "1500ms" })}>
        <line x1="236" y1="110" x2="320" y2="110" stroke="var(--color-brand)" strokeWidth="1" />
        <text x="236" y="124" fontSize="9.5" fill="var(--color-brand)" style={mono}>
          STOPPED
        </text>
        <circle cx="290" cy="158" r="16" fill="none" stroke="var(--color-line-strong)" strokeWidth="3" />
        <circle
          className="draw"
          pathLength={1}
          cx="290"
          cy="158"
          r="16"
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="3"
          transform="rotate(-90 290 158)"
          style={v({ "--len": 1, "--d": "1700ms" })}
        />
        <text x="266" y="162" textAnchor="end" fontSize="9.5" fill="var(--color-muted)" style={mono}>
          COUNTDOWN
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ weak networks */

const BARS = [4, 4, 3, 4, 3, 2, 1, 0, 0, 0, 0, 1, 2, 3, 4, 4];

/** A journey through a stretch with no signal: the alert waits on the phone, then goes out when signal returns. */
export function NetworkViz({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" className={className} aria-hidden="true" focusable="false" data-anim="">
      {/* the no-signal stretch */}
      <rect x="132" y="20" width="84" height="110" fill="var(--color-accent)" opacity="0.07" />
      <text x="174" y="16" textAnchor="middle" fontSize="9.5" fill="var(--color-accent-ink)" style={mono}>
        NO SIGNAL
      </text>
      {/* signal strength along the road */}
      {BARS.map((b, i) => (
        <rect
          key={i}
          className="grow-y"
          x={10 + i * 19}
          y={110 - b * 18}
          width="9"
          height={Math.max(b * 18, 2)}
          rx="1.5"
          fill={b === 0 ? "var(--color-accent)" : "var(--color-brand)"}
          opacity={b === 0 ? 0.5 : 0.25 + b * 0.15}
          style={v({ "--d": `${i * 45}ms` })}
        />
      ))}
      {/* the road */}
      <line x1="0" y1="146" x2="320" y2="146" stroke="var(--color-ink)" strokeWidth="1.2" />
      <path d="M0 146 H320" pathLength={100} fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1.5 200" strokeDashoffset="1.5" className="loop-travel" style={v({ "--to": -100, "--dur": "7s" })} />
      {/* the alert: raised here, waits, sent here */}
      <g className="pop" style={v({ "--d": "800ms" })}>
        <rect x="140" y="156" width="68" height="20" rx="10" fill="var(--color-paper)" stroke="var(--color-accent)" />
        <text x="174" y="170" textAnchor="middle" fontSize="9.5" fill="var(--color-accent-ink)" style={mono}>
          QUEUED
        </text>
      </g>
      <g className="pop" style={v({ "--d": "1300ms" })}>
        <rect x="236" y="156" width="68" height="20" rx="10" fill="var(--color-brand)" />
        <text x="270" y="170" textAnchor="middle" fontSize="9.5" fill="var(--color-paper)" style={mono}>
          SENT ✓
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ privacy */

const RECORD: { field: string; kept: boolean; w?: number }[] = [
  { field: "Time", kept: false, w: 92 },
  { field: "Device", kept: false, w: 118 },
  { field: "Person", kept: false, w: 104 },
  { field: "Impact physics", kept: true },
  { field: "Real or false alarm", kept: true },
];

/** An impact summary as it leaves the phone: who, when and which device removed; physics and outcome kept. */
export function PrivacyViz({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" className={className} aria-hidden="true" focusable="false">
      <rect x="8" y="8" width="304" height="174" rx="10" fill="var(--color-paper)" stroke="var(--color-line-strong)" />
      <text x="24" y="32" fontSize="9.5" letterSpacing="1" fill="var(--color-muted)" style={mono}>
        IMPACT SUMMARY
      </text>
      {RECORD.map((r, i) => {
        const y = 56 + i * 27;
        return (
          <g key={r.field}>
            <line x1="24" y1={y + 9} x2="296" y2={y + 9} stroke="var(--color-line)" />
            <text x="24" y={y + 2} fontSize="11.5" fill={r.kept ? "var(--color-ink)" : "var(--color-muted)"}>
              {r.field}
            </text>
            {r.kept ? (
              <g className="pop" style={v({ "--d": `${900 + i * 120}ms` })}>
                <circle cx="282" cy={y - 2} r="8" fill="var(--color-brand)" />
                <path d={`M278 ${y - 2} l3 3 5 -6`} fill="none" stroke="var(--color-paper)" strokeWidth="1.6" />
              </g>
            ) : (
              <rect className="grow-x" x={296 - (r.w ?? 100)} y={y - 9} width={r.w} height="13" rx="2" fill="var(--color-ink)" style={v({ "--d": `${200 + i * 160}ms` })} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ operations */

const LOG = [
  { what: "Confirm booking", by: "Operations", ok: true },
  { what: "Assign vehicle and driver", by: "Dispatch", ok: true },
  { what: "Close duty slip", by: "Driver", ok: true },
  { what: "Raise invoice", by: "Driver", ok: false },
  { what: "Raise invoice", by: "Accounts", ok: true },
];

/** Every change goes through a checked command and is recorded; a role that is not allowed is refused. */
export function OpsViz({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 190" className={className} aria-hidden="true" focusable="false">
      <rect x="8" y="8" width="304" height="174" rx="10" fill="var(--color-night)" />
      <text x="24" y="32" fontSize="9.5" letterSpacing="1" fill="var(--color-night-dim)" style={mono}>
        CHANGE LOG
      </text>
      {LOG.map((l, i) => {
        const y = 58 + i * 26;
        return (
          <g key={i} className="pop" style={v({ "--d": `${i * 180}ms` })}>
            <text x="24" y={y} fontSize="11" fill="rgb(255 255 255 / 0.86)">
              {l.what}
            </text>
            <text x="24" y={y + 11} fontSize="8.5" fill="var(--color-night-dim)" style={mono}>
              BY {l.by.toUpperCase()}
            </text>
            <rect x="214" y={y - 11} width="82" height="18" rx="9" fill={l.ok ? "rgb(143 207 174 / 0.16)" : "rgb(201 78 72 / 0.22)"} />
            <text x="255" y={y + 1} textAnchor="middle" fontSize="9" fill={l.ok ? "var(--color-mint)" : "#f0a49f"} style={mono}>
              {l.ok ? "CHECKED ✓" : "NOT ALLOWED"}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const AREA_VISUALS = { sensing: SensingViz, "weak-networks": NetworkViz, learning: PrivacyViz, operations: OpsViz } as const;
