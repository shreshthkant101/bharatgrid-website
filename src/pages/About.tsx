import type { ReactNode } from "react";
import { academy } from "../academy/config";
import { company, enquiry, telHref } from "../company";
import { Layout } from "../components/Layout";
import { Arrow, Container, display, h2, Label, MoreLink, PageIntro, Reveal, Section, SectionHead, SwipeHint } from "../components/ui";

const prose = "space-y-5 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.8] text-body";
const inline = "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";

function Essay({ id, n, label, title, children, tone }: { id: string; n: string; label: string; title: string; children: ReactNode; tone?: "paper" | "paper-2" }) {
  return (
    <Section id={id} tone={tone}>
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4">
          <Label n={n}>{label}</Label>
        </Reveal>
        <div className="md:col-span-8">
          <Reveal>
            <h2 id={`${id}-title`} className={`${h2} max-w-[20ch]`}>
              {title}
            </h2>
          </Reveal>
          <Reveal className={`mt-8 max-w-[62ch] ${prose}`}>{children}</Reveal>
        </div>
      </div>
    </Section>
  );
}

const PRINCIPLES = [
  ["Evidence before claims", "We test ideas against real data and modelled scenarios before relying on them, and say plainly what we don’t yet know."],
  ["Real conditions first", "Weak networks, aggressive battery saving, low-cost phones and many languages are design inputs from the start, not edge cases."],
  ["Privacy as a requirement", "We collect the minimum, design for consent and delete what we no longer need."],
  ["Knowledge that compounds", "Every product should leave the company more capable: shared methods, tests, tools and people."],
  ["Clear about where we are", "We describe our direction as a direction, and our results as results, and never blur the two."],
];

const FACTS: [string, ReactNode][] = [
  ["Legal name", company.legalName],
  ["Registered", `In India, in ${company.registeredYear}`],
  [
    "Registered office",
    <address key="office" className="not-italic">
      {company.registeredOffice.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
    </address>,
  ],
  ["What we do", "Software and AI/ML engineering: research-driven products and intelligent systems"],
  [
    "Ventures and initiatives",
    <>
      <a href="/ventures#resku" className={inline}>
        Resku
      </a>
      ,{" "}
      <a href="/ventures#veyl" className={inline}>
        VEYL
      </a>{" "}
      and{" "}
      <a href="/academy" className={inline}>
        BharatGrid Academy
      </a>
    </>,
  ],
  [
    "Contact",
    <>
      <a href={`mailto:${company.email}`} className={inline}>
        {company.email}
      </a>
      <span className="block">
        <a href={telHref} className={inline}>
          {company.phone}
        </a>
      </span>
    </>,
  ],
];

const QUESTIONS: [string, ReactNode][] = [
  [
    "What does BharatGrid Systems do?",
    <>
      BharatGrid Systems is an Indian software and AI/ML engineering company. It builds research-driven products and intelligent systems, and works
      towards the digital infrastructure that industries, institutions and essential services depend on. Its ventures are Resku and VEYL; it also runs
      BharatGrid Academy and takes on contract and B2B engineering for other companies.
    </>,
  ],
  ["Where is BharatGrid Systems based?", <>Its registered office is in SAS Nagar (Mohali), Punjab, India.</>],
  [
    "Is BharatGrid Systems a government or power-sector company?",
    <>No. BharatGrid Systems Private Limited is an independent, privately held software company. It is not part of any government body or power-sector organisation.</>,
  ],
  [
    "What is Resku?",
    <>
      Resku is a personal safety app built by BharatGrid Systems, with shared journeys, automatic crash detection, one-tap SOS and alerts that wait
      for signal. It is in testing ahead of public launch at{" "}
      <a href={company.reskuUrl} target="_blank" rel="noopener" className={inline}>
        reskuapp.com
      </a>
      .
    </>,
  ],
  [
    "What is BharatGrid Academy?",
    <>
      {academy.description} {academy.status}. See the{" "}
      <a href="/academy" className={inline}>
        Academy page
      </a>{" "}
      for updates.
    </>,
  ],
  [
    "Does BharatGrid build software for other companies?",
    <>
      Yes. Alongside its own ventures, BharatGrid Systems takes on contract projects and long-term B2B engineering for companies and institutions.
      Client work is confidential. See{" "}
      <a href="/ventures#contract" className={inline}>
        contract and B2B engineering
      </a>
      , or{" "}
      <a href={enquiry.project} className={inline}>
        request a project
      </a>
      .
    </>,
  ],
  [
    "How can I work with BharatGrid?",
    <>
      For partnerships and business enquiries, see{" "}
      <a href="/contact" className={inline}>
        Contact
      </a>
      . People who want to build a career with us start at{" "}
      <a href="/academy" className={inline}>
        BharatGrid Academy
      </a>
      .
    </>,
  ],
];

export default function About() {
  return (
    <Layout page="about">
      <PageIntro
        crumb="About"
        label="About BharatGrid Systems"
        title={
          <>
            An engineering company, <em className="text-brand">built for the long term.</em>
          </>
        }
        visual={
          <figure className="relative overflow-hidden rounded-[22px] bg-night p-7 text-paper sm:p-9">
            <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:radial-gradient(100%_80%_at_100%_0%,black,transparent)]" />
            <p className="relative text-[12px] font-semibold uppercase tracking-[0.16em] text-night-dim">Our motto</p>
            <p lang="hi" className="relative mt-6 font-deva text-[clamp(2.2rem,4vw,3rem)] leading-tight">
              {company.motto}
            </p>
            <figcaption className="relative mt-3 font-display text-[1.3rem] italic text-mint">The nation’s interest above all.</figcaption>
            <dl className="relative mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-[14px]">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-night-dim">Registered</dt>
                <dd className="mt-1">{company.registeredYear}, India</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-night-dim">Based in</dt>
                <dd className="mt-1">SAS Nagar (Mohali), Punjab</dd>
              </div>
            </dl>
          </figure>
        }
        lede={
          <p>
            {company.legalName} is an Indian software and AI/ML engineering company, registered in {company.registeredYear} with its registered
            office in SAS Nagar (Mohali), Punjab. We design, build and run software products and intelligent systems, and we treat the engineering
            behind them as research.
          </p>
        }
      />

      <Essay id="why" n="01" label="Why we exist" title="To help India build the future.">
        <p>
          India’s industries, institutions and essential services increasingly run on software. Too often, that software is built for conditions
          that don’t match how India actually works: steady networks, uniform devices, a single language, users who can always stop to type.
        </p>
        <p>
          We think the systems India depends on should start from Indian conditions and be engineered to a standard that institutions can rely on for
          decades. BharatGrid exists to build that capability: the engineering, the technology and the institutional knowledge behind it.
        </p>
      </Essay>

      <Essay id="intent" n="02" label="What we intend to build" title="Our products are where we begin." tone="paper-2">
        <p>
          Over the long term, we intend to work on the layers beneath applications: dependable platforms, intelligent systems and digital
          infrastructure that other organisations can build on. That is a direction, and a long one.
        </p>
        <p>
          Today we have two ventures in development, Resku and VEYL, a training academy, and contract engineering for other companies. Nothing on this site should be read as a claim that we have built
          national-scale systems. It is a description of where we are heading, and of why we build the way we do.
        </p>
        <p>
          <a href="/engineering" className={inline}>
            Engineering &amp; Research
          </a>{" "}
          sets out the work behind that direction, and{" "}
          <a href="/ventures" className={inline}>
            Ventures
          </a>{" "}
          the ventures it is in today.
        </p>
      </Essay>

      <Section id="principles">
        <SectionHead id="principles-title" n="03" label="How we work" title={["Principles we", <em className="text-brand">hold ourselves to.</em>]} />
        <ul className="m-rail m-rail-cards mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line-strong/70 bg-line-strong/70 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 90} className="group bg-paper p-7 transition-colors duration-500 hover:bg-sage sm:p-9">
              <span className={`${display} block text-[2.8rem] leading-none text-brand/25 transition-colors duration-500 group-hover:text-brand`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.7] text-body">{text}</p>
            </Reveal>
          ))}
          <Reveal as="li" delay={180} className="bg-brand text-paper">
            <a href="/engineering" className="link-arrow flex h-full flex-col justify-between gap-10 p-7 sm:p-9">
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-sage">In practice</span>
              <span className="flex items-end justify-between gap-6 font-display text-[1.7rem] leading-tight">
                How these principles shape our engineering
                <Arrow className="mb-2" />
              </span>
            </a>
          </Reveal>
        </ul>
        <SwipeHint count={PRINCIPLES.length + 1} />
      </Section>

      <Essay id="people" n="04" label="People" title="We would rather develop people than only hire them." tone="paper-2">
        <p>
          BharatGrid Academy is how we find and develop the people who build the company. It trains people properly, gives real responsibility to
          those who earn it, and is designed to bring them into the team. {academy.status}.
        </p>
        <p>
          <a href="/academy" className={inline}>
            About BharatGrid Academy
          </a>
        </p>
      </Essay>

      <Section id="company">
        <SectionHead id="company-title" n="05" label="Company information" title={["The facts."]} />
        <Reveal>
          <dl className="mt-14 border-b border-line md:mt-16">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-2 border-t border-line py-5 md:grid-cols-12 md:gap-10">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted md:col-span-4 md:pt-1">{k}</dt>
                <dd className="text-[16px] leading-[1.65] text-ink md:col-span-8">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <Section id="questions" tone="paper-2">
        <SectionHead id="questions-title" n="06" label="Questions" title={["Common questions", <em className="text-brand">about BharatGrid.</em>]} />
        <Reveal className="mt-14 border-t border-ink/80 md:ml-[calc(33.333%+0.833rem)] md:mt-16">
          {QUESTIONS.map(([q, a]) => (
            <details key={q} className="qa group border-b border-line-strong">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[17px] font-medium leading-snug text-ink transition-colors hover:text-brand">
                {q}
                <span aria-hidden="true" className="qa-icon mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong group-open:border-brand group-open:bg-brand group-open:text-paper">
                  <svg viewBox="0 0 12 12" width="11" height="11">
                    <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </summary>
              <div className="max-w-[62ch] pb-6 pr-10 text-[16px] leading-[1.7] text-body">{a}</div>
            </details>
          ))}
        </Reveal>
      </Section>

      <section aria-labelledby="about-next-title" className="py-20 md:py-28">
        <Container className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Label>Next</Label>
          </div>
          <div className="md:col-span-8">
            <h2 id="about-next-title" className={`${display} max-w-[24ch] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12]`}>
              See what we work on, or get in touch.
            </h2>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <MoreLink href="/engineering">Engineering &amp; Research</MoreLink>
              <MoreLink href="/contact">Contact</MoreLink>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
