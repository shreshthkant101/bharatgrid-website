import type { CSSProperties } from "react";
import { APPLICATIONS_CLOSE, fellowship } from "../academy/config";
import { company } from "../company";
import { Diagram } from "../components/Diagram";
import { Layout } from "../components/Layout";
import { AREA_VISUALS, SignalGrid } from "../components/Visuals";
import { IMAGES, imgUrl, srcSet, type Img } from "../images";
import { Arrow, Container, display, External, h2, Label, Lines, MoreLink, Reveal, Section, SectionHead, Status } from "../components/ui";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-2.5 pt-2.5 sm:px-4 sm:pt-4">
      <div className="relative overflow-hidden rounded-[22px] bg-night text-paper sm:rounded-[30px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_40%,rgb(20_90_66/0.55),transparent)]" />
        <Container className="relative grid gap-6 pb-6 pt-12 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pb-20 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-night-dim">
              <span aria-hidden="true" className="h-px w-8 bg-mint" />
              {company.legalName} · India
            </p>
            <h1 id="hero-title" className={`${display} mt-8 max-w-[15ch] text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[1.01]`}>
              Engineering the next generation of India’s <em className="text-mint">digital infrastructure.</em>
            </h1>
            <p className="enter mt-8 max-w-[52ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.65] text-night-dim" style={v({ "--d": "100ms" })}>
              BharatGrid Systems is an Indian software and AI/ML engineering company. We build research-driven products and intelligent systems,
              starting with our own, and work towards the systems that industries, institutions and essential services depend on.
            </p>
            <div className="enter mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={v({ "--d": "180ms" })}>
              <a href="/engineering" className="btn btn-light">
                Our engineering
                <Arrow />
              </a>
              <a href="/about" className="btn btn-outline-light">
                About BharatGrid
                <Arrow />
              </a>
            </div>
          </div>
          <div className="enter -mx-4 lg:col-span-5 lg:mx-0" style={v({ "--d": "250ms" })}>
            <SignalGrid className="h-auto w-full xl:scale-110" />
          </div>
        </Container>
      </div>
    </section>
  );
}

const FACTS: [string, string][] = [
  ["Registered", `${company.registeredYear}, SAS Nagar (Mohali), Punjab`],
  ["Resku", "Personal safety · in testing"],
  ["Resku Business", "Transport operations · in development"],
  ["BharatGrid Academy", "First cohort · January 2027"],
];

function FactStrip() {
  return (
    <Container>
      <dl className="enter grid grid-cols-2 lg:grid-cols-4" style={v({ "--d": "300ms" })}>
        {FACTS.map(([k, val], i) => (
          <div key={k} className={`border-b border-line py-5 pr-4 lg:border-b-0 lg:py-7 ${i % 2 === 1 ? "border-l border-line pl-4" : ""} ${i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""}`}>
            <dt className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-accent-ink">{k}</dt>
            <dd className="mt-1.5 text-[14.5px] leading-snug text-ink">{val}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}

const STAGES = [
  {
    when: "Today",
    text: "Two products in development, Resku and Resku Business. An engineering practice built on testing and evidence. And BharatGrid Academy, our training and hiring programme.",
  },
  {
    when: "Next",
    text: "Resku and Resku Business in public use, and BharatGrid Academy’s first cohort, from 1 January 2027.",
  },
  {
    when: "Direction",
    text: "Platforms, intelligent systems and, in time, digital infrastructure that institutions and essential services can build on.",
  },
];

function Direction() {
  return (
    <Section id="direction">
      <SectionHead
        id="direction-title"
        n="01"
        label="Our direction"
        title={["Beyond applications.", <em className="text-brand">Towards infrastructure.</em>]}
        intro={
          <>
            <p>
              India’s next decades will run on systems most people never see: software that coordinates transport, keeps people in touch when
              networks fail, moves information between institutions and supports essential services. Those systems have to work in Indian
              conditions, with patchy coverage, a wide range of phones and many languages, and they have to be trustworthy.
            </p>
            <p className="mt-5">
              We start with products because products force engineering to meet reality. Each one teaches us something about sensing, reliability,
              data and people, and that knowledge stays with the company long after any single product.
            </p>
          </>
        }
      />
      {/* a timeline: solid where the work exists, dashed where it is direction */}
      <Reveal as="ol" className="relative mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-8">
        <span aria-hidden="true" className="grow-x absolute left-0 top-[7px] hidden h-px w-2/3 bg-ink md:block" />
        <span
          aria-hidden="true"
          className="fade absolute right-0 top-[7px] hidden h-px w-1/3 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_4px,transparent_4px_10px)] md:block"
          style={v({ "--d": "900ms" })}
        />
        {STAGES.map((s, i) => (
          <li key={s.when} {...{ className: "stagger relative", style: v({ "--i": i * 2 }) }}>
            <span
              aria-hidden="true"
              className={`relative z-10 block h-[15px] w-[15px] rounded-full ${
                i === 0 ? "bg-brand" : i === 1 ? "border-2 border-brand bg-paper" : "border-2 border-dashed border-accent bg-paper"
              }`}
            />
            <p className={`mt-6 font-mono text-[12px] uppercase tracking-[0.14em] ${i === 2 ? "text-accent-ink" : "text-brand"}`}>{s.when}</p>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-[1.7] text-body">{s.text}</p>
          </li>
        ))}
      </Reveal>
      <Reveal>
        <p className="mt-14 max-w-[62ch] border-l-2 border-accent pl-5 text-[14.5px] leading-relaxed text-muted">
          We are early in this work. We describe our direction plainly so that it is never mistaken for something we have already built.
        </p>
      </Reveal>
    </Section>
  );
}

const AREAS = [
  {
    id: "sensing",
    title: "Sensing and event detection",
    text: "Recognising real events, such as a vehicle collision, from the motion sensors and GPS in an ordinary phone, and telling them apart from the everyday jolts that look similar.",
    today: "Crash detection in Resku, for people in vehicles and on foot",
  },
  {
    id: "weak-networks",
    title: "Systems for weak networks",
    text: "Software that keeps working when the network does not: alerts that wait on the phone and go out when signal returns, and maps of where coverage drops away.",
    today: "Offline-safe alerts and coverage mapping in Resku",
  },
  {
    id: "learning",
    title: "Privacy-preserving learning",
    text: "Collecting only what a model needs, with consent, delay and anonymity designed in, so systems can improve without becoming a record of people’s lives.",
    today: "Anonymous, consent-based training data for crash detection",
  },
  {
    id: "operations",
    title: "Operations platforms",
    text: "Software that runs real businesses, from bookings and dispatch to billing, built so that every change is checked and recorded, and so that AI assistance can work within limits people set.",
    today: "Resku Business, for passenger transport operators",
  },
] as const;

function Engineering() {
  return (
    <Section id="engineering" tone="paper-2">
      <SectionHead
        id="engineering-title"
        n="02"
        label="What we work on"
        title={["Engineering grounded in", <em className="text-brand">problems we are already solving.</em>]}
        intro={<p>Each area below begins with work that exists in our products today. That is where our research questions come from.</p>}
      />
      <ul className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2">
        {AREAS.map((a, i) => {
          const Visual = AREA_VISUALS[a.id];
          return (
            <Reveal as="li" key={a.id} delay={(i % 2) * 100}>
              <a
                href={`/engineering#${a.id}`}
                className="group flex h-full flex-col rounded-[20px] border border-line-strong/70 bg-paper p-6 transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_50px_-30px_rgb(29_36_32/0.45)] sm:p-8"
              >
                <div className="overflow-hidden rounded-xl border border-line bg-paper-2/60 p-4 sm:p-5">
                  <Visual className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-7 flex items-center justify-between gap-4 text-[clamp(1.2rem,1.7vw,1.4rem)] font-semibold tracking-[-0.015em]">
                  {a.title}
                  <Arrow className="text-muted group-hover:text-ink" />
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-body">{a.text}</p>
                <p className="mt-auto pt-6 text-[13px] text-muted">
                  <span className="font-mono uppercase tracking-[0.12em] text-accent-ink">Today</span> · {a.today}
                </p>
              </a>
            </Reveal>
          );
        })}
      </ul>
      <Reveal className="mt-14">
        <MoreLink href="/engineering">Engineering &amp; Research</MoreLink>
      </Reveal>
    </Section>
  );
}

const PRODUCTS = [
  {
    n: "01",
    name: "Resku",
    status: "Personal safety · in testing",
    text: "A safety app for families: shared journeys, automatic crash detection with a countdown to cancel, one-tap SOS, and alerts that wait for signal.",
    href: "/work#resku",
    more: "The case study",
    img: IMAGES.family as Img,
  },
  {
    n: "02",
    name: "Resku Business",
    status: "Transport operations · in development",
    text: "An operations platform for passenger transport operators: bookings, dispatch, duty records, invoicing and customer accounts in one system.",
    href: "/work#resku-business",
    more: "More about Resku Business",
    img: IMAGES.bus as Img,
  },
  {
    n: "03",
    name: "BharatGrid Academy",
    status: "Talent · applications open until 30 November 2026",
    closes: true,
    text: `How we find and develop people. Its first programme, ${fellowship.name}, starts with free evening training in Mohali and leads, on performance, to a paid internship and full-time roles.`,
    href: "/academy",
    more: "BharatGrid Academy",
  },
];

/** A product's picture in its row: a photograph for Resku and Resku Business, the stage path for the Academy. */
function Thumb({ img }: { img?: Img }) {
  const box = "relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-2xl sm:h-[104px] sm:w-[140px]";
  if (!img) {
    return (
      <span aria-hidden="true" className={`${box} flex items-center justify-center bg-brand`}>
        <svg viewBox="0 0 96 32" className="w-[70%] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110">
          <path d="M10 16H86" stroke="var(--color-mint)" strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="10" cy="16" r="7" fill="var(--color-mint)" />
          <circle cx="48" cy="16" r="7" fill="var(--color-brand)" stroke="var(--color-mint)" strokeWidth="1.5" />
          <circle cx="86" cy="16" r="7" fill="var(--color-brand)" stroke="var(--color-mint)" strokeWidth="1.5" />
        </svg>
      </span>
    );
  }
  return (
    <span className={box}>
      <img
        src={imgUrl(img.id, 480)}
        srcSet={srcSet(img.id)}
        sizes="140px"
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110"
        style={img.position ? { objectPosition: img.position } : undefined}
      />
    </span>
  );
}

function Work() {
  return (
    <Section id="work">
      <SectionHead
        id="work-title"
        n="03"
        label="Our work"
        title={["Products are", <em className="text-brand">where we begin.</em>]}
        intro={<p>They are the clearest evidence of our engineering, and the first of the things we intend to build.</p>}
      />
      <ul className="mt-14 border-t border-ink md:mt-20">
        {PRODUCTS.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 80} className="border-b border-line-strong">
            <a href={p.href} className="group relative grid gap-5 overflow-hidden py-7 md:grid-cols-12 md:items-center md:gap-8 md:py-8">
              {/* a wash that fills the row on hover */}
              <span aria-hidden="true" className="absolute inset-0 -z-0 origin-left scale-x-0 bg-sage transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100" />
              <span className="relative hidden font-mono text-[12px] text-accent-ink md:col-span-1 md:block">{p.n}</span>
              <span className="relative flex items-center gap-5 md:col-span-6 md:gap-7">
                <Thumb img={p.img} />
                <span className="min-w-0">
                <span className={`${display} block text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] transition-transform duration-500 group-hover:translate-x-1.5`}>{p.name}</span>
                <span className="mt-2.5 block">
                  <Status>
                    {p.closes ? (
                      <span data-closes={APPLICATIONS_CLOSE.toISOString()} data-closed="Talent · applications for 2027 have closed">
                        {p.status}
                      </span>
                    ) : (
                      p.status
                    )}
                  </Status>
                </span>
                </span>
              </span>
              <span className="relative max-w-[52ch] text-[16px] leading-[1.7] text-body md:col-span-4">{p.text}</span>
              <span className="relative hidden justify-end md:col-span-1 md:flex">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-paper">
                  <Arrow />
                </span>
              </span>
              <span className="sr-only">{p.more}</span>
            </a>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-8">
        <a href={company.reskuUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-ink">
          Resku’s own site: reskuapp.com <External />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Reveal>
    </Section>
  );
}

const PRINCIPLES = [
  ["Evidence before claims", "We test ideas against real data and modelled scenarios before relying on them, and say plainly what we don’t yet know."],
  ["Real conditions first", "Weak networks, aggressive battery saving, low-cost phones and many languages are design inputs from the start, not edge cases."],
  ["Privacy as a requirement", "We collect the minimum, design for consent and delete what we no longer need."],
  ["Knowledge that compounds", "Every product should leave the company more capable: shared methods, tests, tools and people."],
];

function Principles() {
  return (
    <Section id="principles" tone="night" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative">
        <SectionHead id="principles-title" n="04" label="How we work" tone="night" title={["Principles we", <em className="text-mint">hold ourselves to.</em>]} />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[20px] bg-white/10 md:mt-20 md:grid-cols-2">
          {PRINCIPLES.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 90} className="group bg-night p-7 transition-colors duration-500 hover:bg-night-2 sm:p-10">
              <span className={`${display} block text-[3.2rem] leading-none text-mint/30 transition-colors duration-500 group-hover:text-mint`}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-2 max-w-[44ch] text-[15.5px] leading-[1.7] text-night-dim">{text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-14">
          <MoreLink href="/about" tone="night">
            About BharatGrid
          </MoreLink>
        </Reveal>
      </div>
    </Section>
  );
}

function Invitation() {
  return (
    <section id="talk" aria-labelledby="talk-title" className="relative overflow-hidden bg-brand py-20 text-paper md:py-28">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -bottom-48 -right-32 h-[600px] w-[600px] opacity-[0.12]" fill="none" stroke="currentColor">
        {[80, 140, 200, 260].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} strokeWidth="1" />
        ))}
      </svg>
      <Container className="relative grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4 md:pt-4">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-sage">
            <span aria-hidden="true" className="h-px w-6 bg-white/40" />
            Work with us
          </p>
        </Reveal>
        <div className="md:col-span-8">
          <Reveal>
            <h2 id="talk-title" className={`${h2} max-w-[20ch]`}>
              <Lines lines={["If these are problems you care about,", <em className="text-sage">we would like to hear from you.</em>]} />
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.7] text-sage">
              We welcome conversations with engineers, researchers, institutions and partners. People who want to build their careers with us start
              at BharatGrid Academy.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="/contact" className="btn btn-light">
                Contact us
                <Arrow />
              </a>
              <a href="/academy" className="btn btn-outline-light">
                BharatGrid Academy
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <Layout page="home">
      <Hero />
      <FactStrip />
      <section aria-labelledby="diagram-caption" className="pb-20 pt-14 md:pb-28 md:pt-20">
        <Container>
          <Reveal className="mb-8">
            <Label n="00">How the work connects</Label>
          </Reveal>
          <Diagram />
        </Container>
      </section>
      <Direction />
      <Engineering />
      <Work />
      <Principles />
      <Invitation />
    </Layout>
  );
}
