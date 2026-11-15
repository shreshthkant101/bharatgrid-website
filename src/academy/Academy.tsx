import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { company } from "../company";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Container, display, h2, Label, Lines, Reveal } from "../components/ui";
import { IDS } from "../site/schema";
import { ApplicationsProvider, ApplyButton, BrochureLink, Deadline, HeaderApply, JumpButton } from "./apply";
import { APPLY_URL, fellowship } from "./config";
import { DayTimeline, MethodLoop, PathPanel, Seats, SixtyEvenings, WeekStrip } from "./visuals";

/* BharatGrid Academy's Business Fellowship Programme '27. Facts come from config.ts and the programme brief of
 * 15 Nov 2026: free evening training, then a paid internship for members who qualify, then full-time roles on
 * performance. Nothing here may read as automatic progression, guaranteed pay or an unconditional job. */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ---------------------------------------------------------------- icons */

const ICONS: Record<string, ReactNode> = {
  clock: (
    <>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 5.5V10l3 2" />
    </>
  ),
  free: (
    <>
      <path d="M3.5 10.2 9.8 3.9h6.3v6.3l-6.3 6.3z" />
      <circle cx="13" cy="7" r="1" />
    </>
  ),
  pin: (
    <>
      <path d="M10 17.5s5.5-5 5.5-9.25a5.5 5.5 0 0 0-11 0C4.5 12.5 10 17.5 10 17.5z" />
      <circle cx="10" cy="8.25" r="1.9" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.5" width="14" height="12.5" rx="1.5" />
      <path d="M3 8.5h14M7 2.75v3.5M13 2.75v3.5" />
    </>
  ),
  people: (
    <>
      <circle cx="7.5" cy="7" r="2.6" />
      <path d="M2.75 16.5c.5-2.9 2.4-4.5 4.75-4.5s4.25 1.6 4.75 4.5" />
      <circle cx="14" cy="7.75" r="2.1" />
      <path d="M13.5 12.1c2 .1 3.4 1.6 3.75 4.4" />
    </>
  ),
  flag: (
    <>
      <path d="M4.5 17.5V3" />
      <path d="M4.5 3.5h10l-2.25 3.5 2.25 3.5h-10" />
    </>
  ),
};

function Icon({ name, className = "" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

/* ---------------------------------------------------------------- hero */

const FACTS: { icon: keyof typeof ICONS; label: string; value: string; note: string; key?: boolean }[] = [
  { icon: "clock", label: "Classes", value: "Mon–Fri, 6–8 PM", note: "Evenings, after college or work" },
  { icon: "free", label: "Training fee", value: "Free", note: "No fee, no deposit" },
  { icon: "pin", label: "Where", value: "In person, Mohali", note: "At our Sector 68 office" },
  { icon: "calendar", label: "Duration", value: "Six months", note: "January–June 2027" },
  { icon: "people", label: "Intake", value: "Only 10 members", note: "Selected by interview" },
  { icon: "flag", label: "Apply by", value: "30 November 2026", note: "11:59 PM IST", key: true },
];

/** The first screen has to explain the programme by itself: most visitors arrive from Instagram on a phone.
 *  It renders visible at once (no scroll reveal), and the h1 never animates, so it paints as soon as its font does. */
function Hero() {
  return (
    <section aria-labelledby="fellowship-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(90%_70%_at_80%_10%,black,transparent)]" />
      <Container className="relative pb-16 pt-8 md:pb-20 md:pt-12">
        <div className="grid gap-x-14 gap-y-8 [grid-template-areas:'a'_'c'_'f'_'v'] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-y-10 lg:[grid-template-areas:'a_v'_'c_v'_'f_f']">
          <div className="[grid-area:a]">
            <h1 id="fellowship-title">
              <span className="flex max-w-[40ch] items-start gap-3 text-[14.5px] font-semibold leading-snug text-brand sm:text-[15.5px]">
                <span aria-hidden="true" className="mt-[0.6em] h-px w-6 shrink-0 bg-brand/50" />
                {fellowship.fullName}
              </span>{" "}
              <span className={`${display} mt-5 block text-[clamp(2.15rem,4.1vw,3.3rem)] leading-[1.06]`}>
                Free evening classes in marketing and sales. <em className="text-brand">Perform well, and move on to a paid internship and a full-time job.</em>
              </span>
            </h1>
            <p className="enter mt-6 max-w-[36rem] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.6] text-body" style={v({ "--d": "80ms" })}>
              A six-month, in-person programme in Mohali. Classes run Monday to Friday, 6–8 PM, so you can attend alongside college or a job.
            </p>
          </div>

          <div className="enter self-start [grid-area:c]" style={v({ "--d": "160ms" })}>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ApplyButton className="w-full sm:w-auto" />
              <JumpButton href="#programme" className="w-full sm:w-auto">
                See how it works
              </JumpButton>
            </div>
            <Deadline className="mt-5" />
            <BrochureLink className="mt-3" />
          </div>

          <dl
            className="enter grid grid-cols-2 border-t border-ink/80 [grid-area:f] sm:grid-cols-3 lg:grid-cols-6"
            style={v({ "--d": "240ms" })}
          >
            {FACTS.map((f, i) => (
              <div
                key={f.label}
                className={`flex flex-col gap-1.5 border-b border-line py-4 pr-3 sm:py-5 lg:border-b-0 lg:pr-5 ${i % 2 === 1 ? "border-l pl-4 sm:border-l-0 sm:pl-0" : ""} ${
                  i % 3 !== 0 ? "sm:border-l sm:pl-5" : ""
                } ${i > 0 ? "lg:border-l lg:pl-5" : "lg:border-l-0 lg:pl-0"}`}
              >
                <dt className={`flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] ${f.key ? "text-accent-ink" : "text-muted"}`}>
                  <Icon name={f.icon} className={f.key ? "text-accent" : "text-brand"} />
                  {f.label}
                </dt>
                <dd className="text-[16px] font-semibold leading-snug text-ink sm:text-[17px]">{f.value}</dd>
                <dd className="text-[13px] leading-snug text-muted">{f.note}</dd>
              </div>
            ))}
          </dl>

          <div className="enter [grid-area:v] lg:self-start" style={v({ "--d": "120ms" })}>
            <PathPanel />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- evenings */

function Evenings() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="relative overflow-hidden bg-night py-20 text-paper md:py-28">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Label tone="dim" n="01">
              Evening classes
            </Label>
          </Reveal>
          <Reveal>
            <h2 id="schedule-title" className={`${h2} mt-6 max-w-[16ch]`}>
              <Lines lines={["Classes begin at 6 PM,", <em className="text-mint">after college and office hours.</em>]} />
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-7 max-w-[46ch] space-y-4 text-[17px] leading-[1.7] text-night-dim">
            <p>
              Training runs Monday to Friday, from 6:00 to 8:00 PM, in person in Mohali. We chose these hours so that students and working
              professionals can take part without giving up their college or their job.
            </p>
            <p className="border-l-2 border-mint/50 pl-4 text-[15px]">
              The evening timings are for the training stage, January to March. The internship has its own working hours, which are shared with
              qualifying members before they accept a place.
            </p>
          </Reveal>
        </div>
        <Reveal className="space-y-10 self-center lg:col-span-7 lg:pl-6">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-night-dim">A weekday during training</p>
            <div className="mt-8">
              <DayTimeline />
            </div>
          </div>
          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-night-dim">Five evenings a week, for 12 weeks</p>
            <WeekStrip />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- the three stages */

type Stage = {
  id: string;
  n: string;
  tab: string;
  name: string;
  when: string;
  summary: string;
  facts: [string, string][];
  points: string[];
  note: { tone: "brand" | "accent"; title: string; text: string };
};

const STAGES: Stage[] = [
  {
    id: "training",
    n: "1",
    tab: "Training",
    name: "Professional training",
    when: "January–March 2027 · 12 weeks",
    summary: "Three months of structured, in-person training in Mohali, for all 10 selected members.",
    facts: [
      ["Schedule", "Monday to Friday, 6:00–8:00 PM"],
      ["Classroom time", "About 120 hours"],
      ["Fee", "Free. The training stage is unpaid."],
      ["Who", "All 10 selected members"],
    ],
    points: [
      "Marketing, sales and business fundamentals",
      "Professional communication, sales psychology and negotiation",
      "Mock exercises, case studies, presentations and practical assignments",
      "Individual feedback on your work, from the BharatGrid team, including the company’s founder",
      "Built to fit alongside college or a job",
    ],
    note: { tone: "brand", title: "Free to attend", text: "There is no fee and no deposit. The training stage is unpaid: you are not charged, and you are not paid." },
  },
  {
    id: "internship",
    n: "2",
    tab: "Internship",
    name: "Paid corporate internship",
    when: "April–June 2027 · 12 weeks",
    summary: "Members who perform well in training become eligible for a three-month paid internship inside BharatGrid Systems.",
    facts: [
      ["Teams", "Marketing, or Sales & Business Development"],
      ["Marketing pay", "A fixed stipend"],
      ["Sales pay", "Commission on results, no fixed stipend"],
      ["Hours", "Shared with qualifying members before they accept"],
    ],
    points: [
      "Work on real company projects and business operations",
      "Marketing: campaigns, research, communications, outreach and reporting",
      "Sales & Business Development: real prospects and customers",
      "Pay depends on your role and your performance; sales earnings depend on results",
      "Before you accept, you are told the stipend or commission structure, what is expected and how you will be evaluated",
    ],
    note: {
      tone: "accent",
      title: "Not automatic",
      text: "A place in the training cohort does not guarantee an internship. Moving on depends on your performance in training.",
    },
  },
  {
    id: "employment",
    n: "3",
    tab: "Full-time role",
    name: "Full-time employment",
    when: "After the internship",
    summary: "Members who show the required competence, professionalism and performance during the internship are offered full-time roles at BharatGrid Systems.",
    facts: [
      ["Who", "Members who meet the internship’s performance standards"],
      ["Offer", "A formal offer, with role-specific pay and employment terms"],
    ],
    points: [
      "Offers depend on competence, professionalism and performance in the internship",
      "Employment follows successful completion of the internship",
      "We run this programme to develop people we want to keep, not to hand out certificates",
    ],
    note: {
      tone: "accent",
      title: "Conditional on performance",
      text: "Employment is offered on performance and on successful completion of the internship. It is not guaranteed to every member.",
    },
  },
];

/** The three stages as tabs: one rail across the top, one panel at a time. Without JavaScript all three panels show. */
function Programme() {
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number, focus = false) => {
    setActive(i);
    setMoved(true);
    if (focus) tabs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = STAGES.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select((next + STAGES.length) % STAGES.length, true);
  };

  return (
    <section id="programme" aria-labelledby="programme-title" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4 md:pt-4">
            <Label n="02">The programme</Label>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="programme-title" className={`${h2} max-w-[18ch]`}>
                <Lines lines={["Three stages.", <em className="text-brand">Each one is earned.</em>]} />
              </h2>
            </Reveal>
            <Reveal delay={150} className="mt-6 max-w-[58ch] text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-body">
              Every member starts with the training. Moving into the paid internship, and then into a full-time role, depends on how you perform at
              each stage.
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div role="tablist" aria-label="Programme stages" className="relative grid grid-cols-3 border-b border-line-strong">
            {STAGES.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${s.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={onKey}
                className="group flex min-h-[64px] flex-col items-start gap-1 pb-4 pr-2 text-left sm:flex-row sm:items-center sm:gap-4"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-[15px] transition-colors duration-300 ${
                    active === i ? "border-brand bg-brand text-paper" : "border-line-strong text-muted group-hover:border-ink group-hover:text-ink"
                  }`}
                >
                  {s.n}
                </span>
                <span>
                  <span className={`block text-[14px] font-semibold leading-tight transition-colors sm:text-[16px] ${active === i ? "text-ink" : "text-muted group-hover:text-ink"}`}>
                    {s.tab}
                  </span>
                  <span className="hidden text-[12.5px] text-muted sm:block">{s.when.split(" · ")[0]}</span>
                </span>
              </button>
            ))}
            {/* the stretch of the path covered so far */}
            <span
              aria-hidden="true"
              className="absolute -bottom-px left-0 h-[2px] bg-brand transition-[width] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
              style={{ width: `${((active + 1) / STAGES.length) * 100}%` }}
            />
          </div>

          {STAGES.map((s, i) => (
            <div
              key={s.id}
              role="tabpanel"
              id={`panel-${s.id}`}
              aria-labelledby={`tab-${s.id}`}
              hidden={active !== i}
              tabIndex={0}
              className="pt-10 focus-visible:outline-offset-8 md:pt-14"
            >
              <div key={moved ? `${s.id}-${active}` : s.id} className={`grid gap-10 lg:grid-cols-12 lg:gap-12 ${moved ? "panel-in" : ""}`}>
                <div className="lg:col-span-5">
                  <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-accent-ink">
                    Stage {s.n} · {s.when}
                  </p>
                  <h3 className={`${display} mt-4 text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05]`}>{s.name}</h3>
                  <p className="mt-5 text-[17px] leading-[1.7] text-body">{s.summary}</p>
                  <dl className="mt-8 border-t border-ink/80">
                    {s.facts.map(([k, val]) => (
                      <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3.5">
                        <dt className="text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">{k}</dt>
                        <dd className="text-[15.5px] text-ink">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="lg:col-span-7 lg:pl-6">
                  <ul className="space-y-0">
                    {s.points.map((p, j) => (
                      <li key={p} className="flex gap-4 border-b border-line py-4 text-[16px] leading-[1.6] text-ink first:pt-0">
                        <span aria-hidden="true" className="mt-[3px] font-mono text-[12px] text-brand">
                          {String(j + 1).padStart(2, "0")}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-8 border-l-2 py-1 pl-5 ${s.note.tone === "accent" ? "border-accent" : "border-brand"}`}>
                    <p className={`text-[13px] font-semibold uppercase tracking-[0.12em] ${s.note.tone === "accent" ? "text-accent-ink" : "text-brand"}`}>{s.note.title}</p>
                    <p className="mt-1.5 text-[15.5px] leading-[1.65] text-body">{s.note.text}</p>
                  </div>
                  {i < STAGES.length - 1 && (
                    <button type="button" onClick={() => select(i + 1, true)} className="link-arrow mt-8 inline-flex items-center gap-2.5 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-[6px] hover:decoration-ink">
                      Next: {STAGES[i + 1].name}
                      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="arrow">
                        <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- what you learn */

const SYLLABUS = [
  {
    weeks: "Weeks 1–6",
    title: "Marketing",
    tone: "brand",
    topics: [
      "How businesses attract and keep customers",
      "Consumer behaviour and buying decisions",
      "Positioning, differentiation and branding",
      "Campaign planning, content and messaging",
      "Studying results and improving an approach",
    ],
  },
  {
    weeks: "Weeks 7–12",
    title: "Sales and communication",
    tone: "ink",
    topics: [
      "Prospecting and understanding what customers need",
      "Pitching a product and explaining its value",
      "Listening, body language and how you speak",
      "Handling objections, follow-ups and negotiation",
      "Sales psychology and practical role-play",
    ],
  },
];

function Training() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="border-t border-line bg-paper-2 py-20 md:py-28">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4 md:pt-4">
            <Label n="03">What you learn</Label>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="learn-title" className={`${h2} max-w-[18ch]`}>
                <Lines lines={["You practise the work,", <em className="text-brand">not just the theory.</em>]} />
              </h2>
            </Reveal>
            <Reveal delay={150} className="mt-6 max-w-[58ch] text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-body">
              The opening sessions cover business fundamentals. After that, every topic is taught, practised and reviewed. No previous experience in
              marketing or sales is needed.
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <SixtyEvenings />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6 lg:pl-6">
            <MethodLoop />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
          {SYLLABUS.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className={`border-t-2 pt-6 ${s.tone === "brand" ? "border-brand" : "border-ink"}`}>
              <p className={`font-mono text-[12px] uppercase tracking-[0.08em] ${s.tone === "brand" ? "text-brand" : "text-muted"}`}>{s.weeks}</p>
              <h3 className={`${display} mt-3 text-[2rem] leading-tight`}>{s.title}</h3>
              <ul className="mt-5">
                {s.topics.map((t, j) => (
                  <li key={t} className="stagger flex gap-3 border-b border-line py-3 text-[15.5px] leading-[1.55] text-body" style={v({ "--i": j })}>
                    <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${s.tone === "brand" ? "bg-brand" : "bg-ink"}`} />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- why it is free */

function WhyFree() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-brand py-20 text-paper md:py-28">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] opacity-[0.12]" fill="none" stroke="currentColor">
        {[80, 140, 200, 260].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} strokeWidth="1" />
        ))}
      </svg>
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-sage">
              <span className="font-mono text-[12px] font-normal tracking-normal text-mint">04</span>
              <span aria-hidden="true" className="h-px w-6 bg-white/30" />
              Why the training is free
            </p>
          </Reveal>
          <Reveal>
            <h2 id="why-title" className={`${display} mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.02]`}>
              <Lines lines={["We train the people", <em className="text-sage">we want to hire.</em>]} />
            </h2>
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-5">
          <p className="text-[17px] leading-[1.75] text-sage">
            BharatGrid Academy is run by {fellowship.company}, an IT company in Mohali. We are not a coaching institute, so we do not charge for
            the training. We run it to find and develop the people who will build our marketing and sales teams. That is why the programme leads
            towards a job, and why each step depends on performance.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ApplyButton variant="light" />
            <a href="/about" className="link-arrow inline-flex items-center gap-2 text-[15px] font-medium text-paper underline decoration-white/35 underline-offset-[6px] hover:decoration-white">
              About BharatGrid Systems
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="arrow">
                <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- who can apply */

const AUDIENCE = [
  ["Students", "From any discipline, in any year"],
  ["Graduates", "Any degree, any year"],
  ["Working professionals", "Classes start after office hours"],
  ["Career changers", "From any field, with or without a business background"],
];

const NOT_NEEDED = ["A business degree or any particular background", "Previous work experience", "A CV", "Fees of any kind"];
const LOOKS_FOR = ["curiosity", "initiative", "communication", "discipline", "adaptability", "a real willingness to learn"];

function Eligibility() {
  return (
    <section id="selection" aria-labelledby="selection-title" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4 md:pt-4">
            <Label n="05">Who can apply</Label>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="selection-title" className={`${h2} max-w-[18ch]`}>
                <Lines lines={["If you want", "to build a career,", <em className="text-brand">you can apply.</em>]} />
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className={`${display} mt-8 max-w-[30ch] text-[clamp(1.35rem,2.2vw,1.8rem)] italic leading-[1.3] text-brand`}>
                <span className="text-accent">“</span>We don’t care about your CV. We care about what you’re capable of.<span className="text-accent">”</span>
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal as="ul" className="mt-14 grid grid-cols-2 border-t border-ink/80 md:mt-20 lg:grid-cols-4">
          {AUDIENCE.map(([who, note], i) => (
            <li
              key={who}
              {...{
                className: `stagger border-b border-line py-6 pr-4 ${i % 2 === 1 ? "border-l pl-4" : ""} lg:border-b-0 ${i > 0 ? "lg:border-l lg:pl-6" : ""}`,
                style: v({ "--i": i }),
              }}
            >
              <span aria-hidden="true" className="font-display text-[2.4rem] leading-none text-brand/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-[17px] font-semibold leading-snug text-ink">{who}</p>
              <p className="mt-1 text-[14px] leading-snug text-muted">{note}</p>
            </li>
          ))}
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-16 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">You don’t need</h3>
            <ul className="mt-4 border-t border-line-strong">
              {NOT_NEEDED.map((n, i) => (
                <li key={n} className="stagger flex items-center gap-4 border-b border-line py-3.5 text-[16px] text-ink" style={v({ "--i": i })}>
                  <span aria-hidden="true" className="h-[2px] w-4 shrink-0 bg-accent" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">You do need</h3>
            <div className="mt-4 rounded-2xl bg-sage p-6 sm:p-7">
              <p className="text-[16px] leading-[1.7] text-ink">
                To attend <strong className="font-semibold">in person in Mohali, Monday to Friday, 6:00–8:00 PM</strong>, during the training stage. There is
                no online or remote option. If you qualify for the internship, you also need to meet its own requirements.
              </p>
            </div>
            <h3 className="mt-10 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">What the interview looks for</h3>
            <p className={`${display} mt-3 text-[clamp(1.3rem,2vw,1.6rem)] italic leading-[1.4] text-ink`}>
              {LOOKS_FOR.map((q, i) => (
                <span key={q}>
                  {i === LOOKS_FOR.length - 1 ? "and " : ""}
                  {q}
                  {i < LOOKS_FOR.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- admissions */

const PROCESS = [
  ["Apply", "Fill in the online form. It is free, needs no CV and takes about five minutes."],
  ["Review", "The team reviews every application."],
  ["Interview", "Shortlisted applicants are invited to an interview."],
  ["Selection", "10 members are selected for the first cohort."],
  ["Classes begin", `Training starts on ${fellowship.begins}.`],
];

function Admissions() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="border-t border-line bg-paper-2 py-20 md:py-28">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4 md:pt-4">
            <Label n="06">Admissions</Label>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="admissions-title" className={`${h2} max-w-[18ch]`}>
                <Lines lines={["One form.", "One interview.", <em className="text-brand">Ten places.</em>]} />
              </h2>
            </Reveal>
          </div>
        </div>

        <Reveal as="ol" className="relative mt-14 grid gap-0 md:mt-20 md:grid-cols-5 md:gap-6">
          {/* the line that joins the steps */}
          <span aria-hidden="true" className="grow-x absolute left-0 right-[19%] top-[19px] hidden h-px bg-ink/70 md:block" style={v({ "--d": "200ms" })} />
          <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-4 w-px bg-ink/20 md:hidden" />
          {PROCESS.map(([step, text], i) => (
            <li key={step} className="stagger relative grid grid-cols-[40px_1fr] gap-x-4 pb-8 md:block md:pb-0" style={v({ "--i": i })}>
              <span
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-[16px] ${
                  i === PROCESS.length - 1 ? "bg-brand text-paper" : "border border-ink/70 bg-paper-2 text-ink"
                }`}
              >
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-[16px] font-semibold text-ink">{step}</h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-body">{text}</p>
              </div>
            </li>
          ))}
        </Reveal>
        <Reveal>
          <p className="mt-6 text-[13.5px] text-muted md:mt-10">Applying does not guarantee an interview or a place in the cohort.</p>
        </Reveal>

        <Reveal id="dates" className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-line-strong md:mt-16 md:grid-cols-3">
          <div className="bg-paper p-7 sm:p-9">
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              Applications close
            </p>
            <p className={`${display} mt-4 text-[clamp(1.9rem,3vw,2.5rem)] leading-none text-ink`}>
              <time dateTime="2026-11-30T23:59+05:30">30 November 2026</time>
            </p>
            <p className="mt-3 text-[15px] text-muted">11:59 PM, Indian Standard Time</p>
          </div>
          <div className="bg-paper p-7 sm:p-9">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-brand">Classes begin</p>
            <p className={`${display} mt-4 text-[clamp(1.9rem,3vw,2.5rem)] leading-none text-ink`}>
              <time dateTime="2027-01-01">1 January 2027</time>
            </p>
            <p className="mt-3 text-[15px] text-muted">Training runs January to March</p>
          </div>
          <div className="bg-paper p-7 sm:p-9">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Internship</p>
            <p className={`${display} mt-4 text-[clamp(1.9rem,3vw,2.5rem)] leading-none text-ink`}>April–June 2027</p>
            <p className="mt-3 text-[15px] text-muted">For members who qualify in training</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- questions */

const QUESTIONS: [string, ReactNode][] = [
  [
    "Is the training really free?",
    "Yes. There is no fee and no deposit, and applying is free. The training stage is unpaid: you are not charged for it, and you are not paid for it.",
  ],
  [
    "Can I attend while I study or work?",
    "Yes. That is why classes are held Monday to Friday, from 6:00 to 8:00 PM. These timings apply to the training stage only. The internship has its own working hours and requirements, which are shared with qualifying members before they accept a place.",
  ],
  [
    "Is the internship guaranteed?",
    "No. Members who perform well during training become eligible for the paid internship. A place in the training cohort does not guarantee an internship or a job.",
  ],
  [
    "How is the internship paid?",
    "It depends on your role. Marketing interns receive a fixed stipend. Sales and business development interns earn performance-based commission with no fixed stipend, so their earnings depend on results and are not guaranteed. Qualifying members are told the structure before they accept.",
  ],
  [
    "Will I get a job at the end?",
    "Members who show the required competence, professionalism and performance during the internship are offered full-time roles at BharatGrid Systems, with a formal offer and employment terms. A job is not automatic. We run the programme to develop people we want to keep, so the path is real, and it is earned.",
  ],
  [
    "Do I need a business degree, experience or a CV?",
    "No. The programme is open to students, graduates, working professionals and people changing careers, from any background. You don’t need previous work experience or a CV. Selection is by interview.",
  ],
  [
    "Where are the classes? Can I join online?",
    "Classes are in person only, at our office in Sector 68, Mohali (SAS Nagar). There is no online or remote option.",
  ],
  ["Who teaches the classes?", "The BharatGrid team, including the company’s founder."],
  [
    "How are members selected?",
    "Fill in the online form. The team reviews applications, invites shortlisted applicants to an interview, and selects 10 members for the first cohort. Classes begin on 1 January 2027.",
  ],
  [
    "Who do I contact with a question?",
    <>
      Write to{" "}
      <a href={`mailto:${company.email}?subject=Business%20Fellowship%20Programme%20%E2%80%9927`} className="text-brand underline underline-offset-4">
        {company.email}
      </a>{" "}
      or call{" "}
      <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="text-brand underline underline-offset-4">
        {company.phone}
      </a>
      .
    </>,
  ],
];

function Questions() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <Label n="07">Questions</Label>
          </Reveal>
          <Reveal>
            <h2 id="faq-title" className={`${h2} mt-6 max-w-[12ch]`}>
              <Lines lines={["What people", "ask us."]} />
            </h2>
          </Reveal>
        </div>
        <Reveal className="border-t border-ink/80 lg:col-span-8">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="qa group border-b border-line">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[17px] font-medium leading-snug text-ink transition-colors hover:text-brand sm:text-[18px]">
                {q}
                <span aria-hidden="true" className="qa-icon mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink group-open:border-brand group-open:bg-brand group-open:text-paper">
                  <svg viewBox="0 0 12 12" width="11" height="11">
                    <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </summary>
              <div className="max-w-[62ch] pb-6 pr-10 text-[16px] leading-[1.7] text-body">{a}</div>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- apply */

function FinalCall() {
  return (
    <section id="apply" aria-labelledby="apply-title" className="relative overflow-hidden bg-night py-20 text-paper md:py-28">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_80%_at_20%_100%,black,transparent)]" />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <Label tone="dim">{fellowship.name}</Label>
          </Reveal>
          <Reveal>
            <h2 id="apply-title" className={`${display} mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-[1]`}>
              <Lines lines={["Ten places.", <em className="text-mint">Applications close 30 November.</em>]} />
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-10">
            <Seats />
          </Reveal>
        </div>
        <Reveal delay={150} className="lg:col-span-5">
          <p className="text-[17px] leading-[1.75] text-night-dim">
            Free evening training in Mohali from {fellowship.begins}, a paid internship for members who qualify, and full-time roles for those who
            perform. The application is one online form, and selection is one interview.
          </p>
          <div className="mt-8">
            <ApplyButton label="Apply for the programme" variant="light" className="w-full sm:w-auto" />
            <Deadline tone="night" className="mt-5" />
            <BrochureLink tone="night" className="mt-3" />
            <p className="mt-6 text-[13.5px] leading-relaxed text-night-dim">
              The form opens in Google Forms, in a new tab. Questions:{" "}
              <a href={`mailto:${company.email}?subject=Business%20Fellowship%20Programme%20%E2%80%9927`} className="text-paper underline underline-offset-4">
                {company.email}
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- page */

const structuredData = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    "@id": `${fellowship.url}#programme`,
    name: fellowship.fullName.replace(/’/g, "'"),
    alternateName: fellowship.short.replace("’", "'"),
    description:
      "A six-month, in-person programme in Mohali in marketing, sales, business development and professional skills. It begins with three months of free evening classes (Monday to Friday, 6–8 PM), continues with a three-month paid internship for members who qualify on performance, and offers full-time roles at BharatGrid Systems to members who perform well in the internship.",
    url: fellowship.url,
    // the same Academy and company the site-wide graph in <head> describes (src/site/schema.ts)
    provider: {
      "@type": "EducationalOrganization",
      "@id": IDS.academy,
      name: "BharatGrid Academy",
      url: fellowship.url,
      parentOrganization: { "@id": IDS.org, name: company.legalName, url: `${company.url}/` },
    },
    educationalProgramMode: "in-person",
    timeOfDay: "Evening",
    timeToComplete: "P6M",
    startDate: "2027-01-01",
    endDate: "2027-06-30",
    applicationDeadline: "2026-11-30",
    maximumEnrollment: fellowship.seats,
    programPrerequisites: "None. Open to students, graduates, working professionals and career changers; selection is by interview.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR", category: "Free" },
    occupationalCategory: ["Marketing", "Sales", "Business Development"],
    potentialAction: { "@type": "ApplyAction", target: APPLY_URL },
  }).replace(/</g, "\\u003c");

export default function Academy() {
  return (
    <ApplicationsProvider>
      <a href="#main" className="sr-only z-[60] rounded-full bg-brand px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
        Skip to content
      </a>
      <Header page="academy" action={<HeaderApply />} />
      <main id="main" className="bg-paper text-ink">
        <Hero />
        <Evenings />
        <Programme />
        <Training />
        <WhyFree />
        <Eligibility />
        <Admissions />
        <Questions />
        <FinalCall />
      </main>
      <Footer page="academy" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
    </ApplicationsProvider>
  );
}
