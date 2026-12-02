import type { CSSProperties, ReactNode } from "react";
import { Layout } from "../components/Layout";
import { AREA_VISUALS, SensingViz } from "../components/Visuals";
import { Container, display, Label, MoreLink, PageIntro, Reveal, Section, SectionHead, SwipeHint } from "../components/ui";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const prose = "space-y-5 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.8] text-body";

function Area({ id, n, title, where, children, points }: { id: string; n: string; title: string; where: string; children: ReactNode; points: string[] }) {
  const Visual = AREA_VISUALS[id as keyof typeof AREA_VISUALS];
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="grid gap-7 border-t border-line-strong py-12 md:grid-cols-12 md:gap-10 md:py-20">
      <Reveal className="md:col-span-5 lg:col-span-4">
        <div className="md:sticky md:top-28">
          <p className="font-mono text-[12px] text-accent-ink">{n}</p>
          <h3 id={`${id}-title`} className={`${display} mt-3 max-w-[18ch] text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.1]`}>
            {title}
          </h3>
          <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            {where}
          </p>
          {Visual && (
            <div className="mt-8 rounded-2xl border border-line-strong/70 bg-paper p-4 sm:p-5">
              <Visual className="h-auto w-full" />
            </div>
          )}
        </div>
      </Reveal>
      <div className="md:col-span-7 lg:col-span-8">
        <Reveal className={prose}>{children}</Reveal>
        <Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-4 border-t border-line pt-8 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] leading-[1.6] text-ink">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}

function Current() {
  return (
    <Section id="current">
      <SectionHead
        id="current-title"
        n="01"
        label="Current work"
        title={["What we", <em className="text-brand">build today.</em>]}
        intro={<p>Every area here is in working code, in products that are in testing or development. Results are described in words, not marketing numbers.</p>}
      />
      <div className="mt-16 md:mt-20">
        <Area
          id="sensing"
          n="1.1"
          title="Event detection from everyday sensors"
          where="In Resku"
          points={[
            "Several independent signals combined into one judgement",
            "No alert until the vehicle is confirmed to have stopped, then a countdown the person can cancel",
            "Separate detection for people on foot struck by a vehicle",
            "Everyday look-alikes modelled and tested explicitly",
          ]}
        >
          <p>
            Resku detects possible vehicle collisions using the accelerometer, gyroscope and GPS of an ordinary phone. A single strong reading is
            never enough. The decision draws on several independent signals: the shape of the impact, rotation, the change in speed, and what the
            phone and the vehicle do afterwards. It waits for the vehicle to come to rest before it alerts anyone.
          </p>
          <p>
            Most of the difficulty is in the look-alikes: potholes and speed breakers, a phone dropped or tossed onto a bed, someone sitting down
            hard. A person on foot struck by a vehicle produces a very different signature from a collision inside a car, so it is detected
            separately.
          </p>
        </Area>

        <Area
          id="weak-networks"
          n="1.2"
          title="Software for weak networks and constrained phones"
          where="In Resku"
          points={[
            "Alerts queued on the phone and sent as soon as signal returns",
            "Sensing that steps up only when there is something to verify",
            "Location tracking designed around Android and iOS power saving",
            "Anonymous coverage readings, classified by a statistical model",
          ]}
        >
          <p>
            Coverage drops out on highways and in the hills, and phones close background apps to save battery. Resku is engineered for both. An
            alert that cannot be sent waits on the phone and goes out the moment there is signal. Sensors run at full rate only when there is an
            event to check, and location tracking is built to survive the power-saving behaviour of Android and iOS.
          </p>
          <p>
            We also map where signal is lost. Phones that take part contribute anonymous coverage readings on a coarse grid, and a statistical
            model separates genuine no-signal stretches from momentary drops, so the app can warn people before they reach one. The model was first
            trained on simulated journeys that run the app’s own capture code, and is built to be refitted on real readings.
          </p>
        </Area>

        <Area
          id="learning"
          n="1.3"
          title="Privacy-preserving data for learning"
          where="In Resku"
          points={[
            "Physics and outcome only: no time, device or person",
            "Uploaded only after a delay, with consent",
            "Raw event logs purged on a schedule",
            "Consent can be withdrawn, which clears what is waiting to upload",
          ]}
        >
          <p>
            Detection improves with real data, but crash data is sensitive. With consent, Resku keeps an anonymous summary of each impact it
            judges: the physics of the event and whether it turned out to be real, without the time, the device or the person.
          </p>
          <p>
            Summaries leave the phone only after a delay, and the server’s raw event logs are purged on a schedule, so a summary cannot easily be
            joined back to an individual. This is the data we intend to train future detection models on.
          </p>
        </Area>

        <Area
          id="operations"
          n="1.4"
          title="Operations platforms and assistive AI"
          where="In VEYL"
          points={[
            "Every change made through typed, validated commands, and recorded",
            "Access controlled by role, enforced in the database as well as the application",
            "Country-specific rules kept in separate packs on a neutral core",
            "AI assistance being designed to act only within limits people set",
          ]}
        >
          <p>
            VEYL is an operations platform for businesses, built first for passenger transport operators. At its core, every change, whether a person makes it or
            software does, passes through typed, validated commands and is recorded. Permissions are enforced in the database as well as in the
            application.
          </p>
          <p>
            Rules that differ between countries, such as language, tax and messaging, live in separate packs on a neutral core, so the same system
            can serve operators in different places. We are designing AI assistance for the platform to work inside explicit limits on what it may
            do, with people deciding how much it is trusted.
          </p>
        </Area>

        <Area
          id="languages"
          n="1.5"
          title="Language and access"
          where="In Resku and VEYL"
          points={["Resku available in seven languages", "Notifications delivered in each recipient’s own language", "Plain descriptions in place of opaque scores"]}
        >
          <p>
            A safety alert is only useful if the person receiving it understands it at once. Resku is available in seven languages, and each
            notification reaches its recipient in their own language, whatever language the sender uses.
          </p>
          <p>We also prefer plain descriptions to numbers people cannot interpret, and say nothing at all when the evidence is too thin.</p>
        </Area>
      </div>
    </Section>
  );
}

const METHOD = [
  ["Specify, then implement", "Detection logic is written and tested first as a reference model, then mirrored in the app, with conformance tests that hold both to the same expected results."],
  ["Replay before release", "We run the app’s real code against modelled sensor and GPS data for many scenarios, including collisions, near misses and everyday look-alikes, before a change reaches a phone."],
  ["Trace every false alarm", "Alerts from field testing are reviewed, and a false alarm is traced to a cause before anything is changed."],
  ["Write it down", "Decisions, assumptions and open questions are documented, so knowledge belongs to the company rather than to one person."],
];

function Method() {
  return (
    <Section id="method" tone="night" className="relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative">
        <SectionHead
          id="method-title"
          n="02"
          label="How we work"
          tone="night"
          title={["Engineering as a", <em className="text-mint">research practice.</em>]}
          intro={<p>We treat our own systems as subjects of study. These four habits, in this order, are how we keep what we build honest.</p>}
        />
        <Reveal as="ol" className="m-rail m-rail-cards m-rail-night relative mt-12 grid gap-px overflow-hidden rounded-[20px] bg-white/10 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {METHOD.map(([title, text], i) => (
            <li key={title} {...{ className: "stagger group relative bg-night p-7 transition-colors duration-500 hover:bg-night-2 sm:p-8", style: v({ "--i": i }) }}>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-mint/50 font-display text-[16px] text-mint transition-colors duration-500 group-hover:bg-mint group-hover:text-night">
                  {i + 1}
                </span>
                {i < METHOD.length - 1 && (
                  <svg viewBox="0 0 40 12" width="40" height="12" aria-hidden="true" className="hidden text-night-dim lg:block">
                    <path d="M0 6h36M31 1.5 36 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                )}
              </div>
              <h3 className="mt-8 text-[18px] font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-night-dim">{text}</p>
            </li>
          ))}
        </Reveal>
        <SwipeHint count={METHOD.length} tone="night" />
      </div>
    </Section>
  );
}

const DIRECTIONS = [
  ["On-device intelligence", "Moving from hand-tuned detection towards models trained on consented, anonymised field data and running on the phone itself."],
  ["Connectivity-aware systems", "Systems that plan for the network they will actually have: predicting coverage, deferring work and degrading gracefully."],
  ["Assistive AI with human authority", "AI that helps run day-to-day operations while people keep authority over what it may do, with autonomy granted gradually and measured."],
  ["Indian-language interfaces", "Products that work as well in Indian languages as in English, including by voice."],
  ["Dependable digital infrastructure", "The long-term aim: platforms that institutions and essential services can build on, engineered for reliability, privacy and scale."],
];

function Directions() {
  return (
    <Section id="directions">
      <SectionHead
        id="directions-title"
        n="03"
        label="Research directions"
        title={["Where the work", <em className="text-brand">is heading.</em>]}
        intro={
          <p>
            These are directions, not results. Each grows out of the current work above, and each will take years. As the work matures, we intend
            to publish engineering notes and findings here.
          </p>
        }
      />
      <ul className="mt-16 md:mt-20">
        {DIRECTIONS.map(([title, text], i) => (
          <Reveal as="li" key={title} delay={i * 60} className="group relative grid gap-3 border-t border-dashed border-line-strong py-8 md:grid-cols-12 md:gap-10">
            <span aria-hidden="true" className="absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-x-100" />
            <div className="flex items-baseline gap-4 md:col-span-4">
              <span aria-hidden="true" className="font-mono text-[12px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className={`${display} text-[1.5rem] leading-tight`}>{title}</h3>
            </div>
            <p className="max-w-[60ch] text-[16px] leading-[1.7] text-body md:col-span-8">{text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export default function Engineering() {
  return (
    <Layout page="engineering">
      <PageIntro
        crumb="Engineering & Research"
        label="Engineering & Research"
        title={
          <>
            Research-driven engineering, <em className="text-brand">grounded in real products.</em>
          </>
        }
        visual={
          <figure className="rounded-[22px] border border-line-strong/70 bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(29_36_32/0.5)] sm:p-7">
            <SensingViz className="h-auto w-full" />
            <figcaption className="mt-4 border-t border-line pt-4 text-[13px] leading-relaxed text-muted">
              An illustration of crash detection in Resku: a pothole is recognised and ignored; an impact, followed by the vehicle stopping, starts a
              countdown the person can cancel.
            </figcaption>
          </figure>
        }
        lede={
          <p>
            We build products to solve real problems and treat the engineering behind them as research. This page sets out what we work on today,
            how we do it, and the directions we intend to pursue. Where something is a direction rather than a result, we say so.
          </p>
        }
      >
        <nav aria-label="On this page" className="chips mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[14px] md:mt-12">
          {[
            ["#current", "Current work"],
            ["#method", "How we work"],
            ["#directions", "Research directions"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="link-draw pb-0.5 text-muted transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
      </PageIntro>
      <Current />
      <Method />
      <Directions />
      <section aria-labelledby="next-title" className="border-t border-line py-20 md:py-28">
        <Container className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Label>Next</Label>
          </div>
          <div className="md:col-span-8">
            <h2 id="next-title" className={`${display} max-w-[24ch] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12]`}>
              See where this engineering is used, or talk to us about it.
            </h2>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <MoreLink href="/ventures">Our ventures</MoreLink>
              <MoreLink href="/contact">Contact</MoreLink>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  );
}
