import type { CSSProperties, ReactNode } from "react";

/* Illustrations for /academy. Each one shows a real fact about the programme (the path, the hours, the weeks,
 * the method, the seats); none is decoration. Text inside them is real text, so it reads without the drawing. */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ------------------------------------------------------------------ the path (hero) */

const PATH = [
  {
    when: "Jan–Mar 2027",
    stage: "Stage 1",
    title: "Professional training",
    detail: "Free evening classes, Mon–Fri, 6–8 PM",
    gate: null,
  },
  {
    when: "Apr–Jun 2027",
    stage: "Stage 2",
    title: "Paid corporate internship",
    detail: "Stipend in marketing, commission in sales",
    gate: "If you perform well in training",
  },
  {
    when: "After the internship",
    stage: "Stage 3",
    title: "Full-time role at BharatGrid",
    detail: "Offered on your internship performance",
    gate: "If you perform well in the internship",
  },
];

/** Training → internship → employment, with the performance gates between them drawn as dashed, conditional steps. */
export function PathPanel() {
  return (
    <figure aria-labelledby="path-caption" className="relative overflow-hidden rounded-[26px] bg-night p-6 text-paper shadow-[0_30px_80px_-40px_rgb(15_26_21/0.7)] sm:p-8" data-anim="">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:radial-gradient(120%_80%_at_100%_0%,black,transparent)]" />
      <div className="relative flex items-baseline justify-between gap-4">
        <figcaption id="path-caption" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-mint">
          How the six months work
        </figcaption>
        <span className="font-mono text-[11.5px] text-night-dim">24 weeks</span>
      </div>

      <ol className="relative mt-6">
        {/* a pulse that runs down the path */}
        <span aria-hidden="true" className="pointer-events-none absolute bottom-6 left-[16px] top-4 w-[2px] overflow-hidden">
          <span className="loop-sweep block h-full w-full bg-[linear-gradient(to_bottom,transparent_80%,var(--color-mint)_95%,transparent)]" />
        </span>
        {PATH.map((s, i) => (
          <li key={s.title} className="enter grid grid-cols-[34px_1fr] gap-x-4" style={v({ "--d": `${250 + i * 160}ms` })}>
            {s.gate && (
              <>
                <span aria-hidden="true" className="flex justify-center">
                  <span className="h-full border-l border-dashed border-white/35" />
                </span>
                <p className="py-3.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[12px] text-night-dim">
                    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
                      <path d="M2 6.5 4.6 9 10 3" fill="none" stroke="var(--color-mint)" strokeWidth="1.6" />
                    </svg>
                    {s.gate}
                  </span>
                </p>
              </>
            )}
            <span aria-hidden="true" className="relative flex h-[34px] w-[34px] items-center justify-center">
              {i === 0 && <span className="loop-ping absolute inset-0 rounded-full bg-mint/40" style={v({ "--dur": "3s" })} />}
              <span
                className={`relative flex h-[34px] w-[34px] items-center justify-center rounded-full font-display text-[15px] ${
                  i === 0 ? "bg-mint text-night" : "border border-mint/60 bg-night text-mint"
                }`}
              >
                {i + 1}
              </span>
            </span>
            <div className="pb-1 pt-0.5">
              <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-night-dim">
                {s.stage} · {s.when}
              </p>
              <p className="mt-1 font-display text-[1.45rem] leading-tight">{s.title}</p>
              <p className="mt-1 text-[14px] leading-snug text-night-dim">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="relative mt-6 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-night-dim">
        Every member starts with the training. Each step after it is earned on performance, not automatic.
      </p>
    </figure>
  );
}

/* ------------------------------------------------------------------ the day (evening classes) */

const HOURS = [8, 10, 12, 14, 16, 18, 20, 22];
const at = (h: number) => `${((h - 8) / 14) * 100}%`;
const clock = (h: number) => `${h > 12 ? h - 12 : h} ${h >= 12 ? "PM" : "AM"}`;

/** A working day from 8 AM to 10 PM: college or work in the daytime, class from 6 to 8 PM. */
export function DayTimeline() {
  return (
    <figure aria-labelledby="day-caption" className="w-full">
      <figcaption id="day-caption" className="sr-only">
        A weekday from 8 AM to 10 PM. College or work fills the day; BharatGrid Academy classes run from 6 PM to 8 PM.
      </figcaption>
      <div aria-hidden="true" className="relative h-[132px]">
        {/* daytime: someone else's hours */}
        <div className="absolute top-[34px] h-[46px] rounded-md border border-white/15 text-white/15" style={{ left: at(9), width: `${(8 / 14) * 100}%` }}>
          <div className="hatch absolute inset-0 rounded-md" />
          <span className="absolute -top-7 left-0 whitespace-nowrap text-[12.5px] text-night-dim">College or work</span>
        </div>
        {/* the class */}
        <div className="grow-x absolute top-[34px] h-[46px] rounded-md bg-mint shadow-[0_0_40px_-4px_var(--color-mint)]" style={{ left: at(18), width: `${(2 / 14) * 100}%`, "--d": "700ms" } as CSSProperties} />
        <span className="fade absolute -top-0.5 whitespace-nowrap text-[12.5px] font-semibold text-mint" style={{ left: at(18), "--d": "1100ms" } as CSSProperties}>
          Class
        </span>
        {/* the hour scale */}
        <div className="absolute inset-x-0 top-[96px] h-px bg-white/20" />
        {HOURS.map((h) => (
          <span key={h} className="absolute top-[92px] flex -translate-x-1/2 flex-col items-center" style={{ left: at(h) }}>
            <span className={`h-2 w-px ${h === 18 || h === 20 ? "bg-mint" : "bg-white/35"}`} />
            <span className={`mt-2 whitespace-nowrap font-mono text-[10.5px] sm:text-[11.5px] ${h === 18 || h === 20 ? "text-mint" : "text-night-dim"}`}>
              {clock(h)}
            </span>
          </span>
        ))}
        {/* the day passing, once, when it comes into view */}
        <span className="day-sun absolute left-0 top-[93px] block h-[7px] w-full" style={{ "--x": at(18) } as CSSProperties}>
          <span className="block h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-paper shadow-[0_0_12px_2px_rgb(255_255_255/0.6)]" />
        </span>
      </div>
    </figure>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The week: five evenings of class, weekends free. */
export function WeekStrip() {
  return (
    <ul aria-label="Classes run Monday to Friday" className="grid grid-cols-7 gap-1.5 sm:gap-2">
      {DAYS.map((d, i) => {
        const on = i < 5;
        return (
          <li
            key={d}
            className={`pop flex flex-col items-center justify-center rounded-xl py-3 ${on ? "border border-mint/40 bg-mint/[0.12]" : "border border-white/10"}`}
            style={v({ "--d": `${300 + i * 70}ms` })}
          >
            <span className={`text-[12.5px] font-medium ${on ? "text-paper" : "text-night-dim/70"}`}>{d}</span>
            <span className={`mt-1 font-mono text-[10px] ${on ? "text-mint" : "text-night-dim/60"}`}>{on ? "6–8 PM" : "Free"}</span>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ the twelve weeks */

/** Twelve weeks, five evenings each, two hours an evening: about 120 hours, marketing first, then sales. */
export function SixtyEvenings() {
  return (
    <figure aria-labelledby="evenings-caption">
      <div aria-hidden="true" className="grid grid-cols-12 gap-1 sm:gap-1.5">
        {Array.from({ length: 12 }, (_, w) => (
          <div key={w} className="grid gap-1 sm:gap-1.5">
            {Array.from({ length: 5 }, (_, d) => (
              <span
                key={d}
                className={`pop block aspect-square rounded-[4px] ${w < 6 ? "bg-brand" : "bg-ink"}`}
                style={v({ "--d": `${w * 55 + d * 18}ms` })}
              />
            ))}
            <span className="mt-1 text-center font-mono text-[10px] text-muted">{w + 1}</span>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-3 text-[12.5px]">
        <span className="flex items-center gap-2 border-t-2 border-brand pt-2 font-medium text-brand">Weeks 1–6 · Marketing</span>
        <span className="flex items-center gap-2 border-t-2 border-ink pt-2 font-medium text-ink">Weeks 7–12 · Sales and communication</span>
      </div>
      <figcaption id="evenings-caption" className="mt-5 text-[14px] leading-relaxed text-muted">
        Each square is one evening class. <span className="text-ink">12 weeks × 5 evenings × 2 hours = about 120 hours</span> of training.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ the method */

const METHOD = [
  { name: "Learn", text: "Instruction and case studies", x: 150, y: 38 },
  { name: "Practise", text: "Mock exercises and role-play", x: 262, y: 150 },
  { name: "Present", text: "Presentations and assignments", x: 150, y: 262 },
  { name: "Feedback", text: "Individual feedback on your work", x: 38, y: 150 },
];

/** How each topic is taught: a loop of learning, practice, presenting and feedback. */
export function MethodLoop() {
  return (
    <figure aria-labelledby="method-caption" className="grid items-center gap-8 sm:grid-cols-[minmax(0,220px)_1fr]" data-anim="">
      <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[260px]" aria-hidden="true" focusable="false">
        <circle cx="150" cy="150" r="112" fill="none" stroke="var(--color-line-strong)" strokeWidth="1" />
        <circle className="draw" pathLength={1} cx="150" cy="150" r="112" fill="none" stroke="var(--color-brand)" strokeWidth="1.6" style={v({ "--len": 1, "--d": "150ms" })} transform="rotate(-90 150 150)" />
        {/* arrowheads on the circle, between the stops */}
        {[45, 135, 225, 315].map((a) => (
          <g key={a} transform={`rotate(${a} 150 150)`}>
            <path d="M150 38 m-5 -5 l6 5 -6 5" transform="translate(0 0)" fill="none" stroke="var(--color-brand)" strokeWidth="1.6" />
          </g>
        ))}
        {/* a dot that goes round */}
        <g className="loop-orbit" style={v({ "--dur": "9s" })}>
          <circle cx="150" cy="38" r="4" fill="var(--color-accent)" />
        </g>
        {METHOD.map((m, i) => (
          <g key={m.name} className="pop" style={v({ "--d": `${300 + i * 140}ms` })}>
            <circle cx={m.x} cy={m.y} r="30" fill="var(--color-paper)" stroke="var(--color-brand)" strokeWidth="1.4" />
            <text x={m.x} y={m.y + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--color-brand)">
              {m.name}
            </text>
          </g>
        ))}
        <text x="150" y="146" textAnchor="middle" fontSize="12" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)" }}>
          EVERY
        </text>
        <text x="150" y="163" textAnchor="middle" fontSize="12" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)" }}>
          TOPIC
        </text>
      </svg>
      <div>
        <figcaption id="method-caption" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
          How each topic is taught
        </figcaption>
        <ol className="mt-4 border-t border-line-strong">
          {METHOD.map((m, i) => (
            <li key={m.name} {...{ className: "stagger grid grid-cols-[2rem_1fr] items-baseline border-b border-line py-3.5", style: v({ "--i": i }) }}>
              <span className="font-mono text-[12px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="font-medium text-ink">{m.name}.</span> <span className="text-body">{m.text}.</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ the seats */

/** Ten places, drawn as ten seats. */
export function Seats({ tone = "night", children }: { tone?: "night" | "paper"; children?: ReactNode }) {
  return (
    <div>
      <p className="sr-only">10 places in the first cohort.</p>
      <ul aria-hidden="true" className="flex flex-wrap gap-2 sm:gap-3">
        {Array.from({ length: 10 }, (_, i) => (
          <li
            key={i}
            className={`pop flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[11px] sm:h-11 sm:w-11 ${
              tone === "night" ? "border-mint/50 text-mint" : "border-brand/50 text-brand"
            }`}
            style={v({ "--d": `${i * 70}ms` })}
          >
            {String(i + 1).padStart(2, "0")}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}
