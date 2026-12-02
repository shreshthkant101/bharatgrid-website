import type { CSSProperties, ReactNode } from "react";
import { academy } from "../academy/config";
import { company } from "../company";
import { Layout } from "../components/Layout";
import { ContractEngineering } from "../components/Contract";
import { OpsViz } from "../components/Visuals";
import { IMAGES } from "../images";
import { Arrow, Container, display, External, h2, Label, MoreLink, PageIntro, Photo, Reveal, Status, SwipeHint } from "../components/ui";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** What happens after a crash, in order: the response Resku is built around. */
const RESPONSE = [
  ["Impact", "The phone’s sensors recognise the signature of a collision."],
  ["At rest", "Resku waits until the vehicle has come to a stop."],
  ["Countdown", "A short countdown the person can cancel if they are fine."],
  ["Circle alerted", "If it isn’t cancelled, their contacts are alerted with their location."],
];

function ResponseFlow() {
  return (
    <figure aria-labelledby="response-caption" className="rounded-[20px] bg-resku p-6 text-white sm:p-8">
      <figcaption id="response-caption" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75">
        How Resku responds to a crash
      </figcaption>
      <Reveal as="ol" className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        <span aria-hidden="true" className="grow-x absolute left-5 right-5 top-5 hidden h-px bg-white/35 lg:block" style={v({ "--d": "150ms" })} />
        {RESPONSE.map(([step, text], i) => (
          <li key={step} {...{ className: "stagger relative", style: v({ "--i": i + 1 }) }}>
            <span className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-[16px] ${i === RESPONSE.length - 1 ? "bg-white text-resku" : "border border-white/50 bg-resku"}`}>
              {i + 1}
            </span>
            <p className="mt-4 text-[16px] font-semibold">{step}</p>
            <p className="mt-1 text-[14.5px] leading-[1.6] text-white/80">{text}</p>
          </li>
        ))}
      </Reveal>
      <p className="mt-8 border-t border-white/20 pt-5 text-[14px] leading-relaxed text-white/80">
        Out of signal? The alert waits on the phone and is sent as soon as signal returns.
      </p>
    </figure>
  );
}

const host = company.reskuUrl.replace(/^https?:\/\//, "");
const prose = "space-y-5 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.8] text-body";

const PRINCIPLES = [
  ["Automatic, not manual", "The most important alert should not depend on someone being able to press a button."],
  ["Family first", "Alerts go to the people who know the person, and who can act immediately."],
  ["Built for Indian conditions", "Patchy networks, potholes and speed breakers, and the full range of phones people actually use."],
  ["Private by design", "Share journeys and moments of need, not a permanent record of someone’s day."],
  ["Calm by default", "Quiet in everyday use, so that when an alert does arrive, it is taken seriously."],
];

const FEATURES = [
  ["Circles", "The people who look out for each other share their location and can see one another at a glance."],
  ["Journeys", "Head out, and your circle can follow along live and is told the moment you arrive."],
  ["Crash detection", "Motion sensors and GPS recognise the signature of a collision. A short countdown lets the person cancel; if they don’t, their contacts are alerted with their location."],
  ["One-tap SOS", "Help can be sent with a single tap, including straight from the lock screen."],
  ["Made for weak signal", "Alerts wait on the phone and go out as soon as there is signal, and known no-signal stretches are flagged before you reach them."],
  ["Private by design", "Saved places stay on the person’s own phone, and what is shared stays in their hands."],
];

const OUTCOMES = [
  ["After a crash", "Family finds out only when someone calls them.", "If the countdown isn’t cancelled, contacts are alerted with a location automatically."],
  ["Getting home", "“Call me when you reach.”", "The circle is told on arrival, without anyone having to ask."],
  ["Out of signal", "The message waits until the person thinks to try again.", "The alert waits on the phone and is sent as soon as signal returns."],
  ["Asking for help", "Unlock the phone, find a contact, make a call.", "One tap, from the lock screen."],
];

const BUSINESS = [
  ["Bookings and enquiries", "From an enquiry and a quote to a confirmed booking, with the customer’s history in one place."],
  ["Dispatch", "Assign vehicles and drivers, and follow each duty from start to finish."],
  ["Duty records", "The steps of each duty and its slip, recorded as the work happens."],
  ["Invoicing and payments", "Invoices raised from completed work, and payments recorded against them."],
  ["Customer accounts", "Companies and the people who travel for them, with billing and credit in view."],
  ["Roles and access", "Each member of the team sees and does only what their role allows."],
];

const label = "text-[12px] font-semibold uppercase tracking-[0.16em]";
const mobileLabel =
  "before:mb-1 before:block before:text-[11px] before:font-semibold before:uppercase before:tracking-[0.16em] before:content-[attr(data-label)] md:before:hidden";

function Chapter({ n, label: name, title, children }: { n: string; label: string; title: string; children: ReactNode }) {
  return (
    <article className="grid grid-cols-[minmax(0,1fr)] gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-24">
      <Reveal className="md:col-span-4">
        <div className="md:sticky md:top-28">
          <p className="font-mono text-[12px] text-resku">{n}</p>
          <h3 className="mt-3 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
            <span aria-hidden="true" className="h-px w-6 bg-resku" />
            {name}
          </h3>
        </div>
      </Reveal>
      <div className="md:col-span-8">
        <Reveal>
          <p className={`${display} max-w-[24ch] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12]`}>{title}</p>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </article>
  );
}

function WomensSafety() {
  return (
    <Reveal
      as="section"
      id="resku-womens-safety"
      aria-labelledby="resku-womens-safety-title"
      className="my-8 grid gap-8 rounded-[24px] border border-line-strong/70 bg-paper-2 p-6 sm:p-8 md:my-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10"
    >
      <Photo
        img={IMAGES.cabPassenger}
        sizes="(min-width: 1240px) 430px, (min-width: 1024px) 40vw, 100vw"
        ratio="aspect-[4/3] lg:aspect-[4/5]"
        className="lg:col-span-5"
      />
      <div className="lg:col-span-7">
        <Label tone="brand">Women’s safety</Label>
        <h3
          id="resku-womens-safety-title"
          className={`${display} mt-5 max-w-[23ch] text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.1]`}
        >
          More peace of mind <em className="text-brand">for women on the move.</em>
        </h3>
        <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.75] text-body">
          For the ride home, the daily commute and journeys on your own: staying connected should feel simple. Resku helps women keep trusted
          people informed without constant calls or repeated check-ins.
        </p>
        <dl className="mt-7 space-y-4 text-[16px] leading-[1.65]">
          {[
            ["Less to remember", "Once you share a journey, updates help your people stay in the loop. Your arrival is shared automatically, taking care of the “I’m home” message."],
            ["Simple when it matters", "A single tap can send an SOS, including from the lock screen, so reaching your people does not mean searching through your phone."],
            ["Ready for patchy signal", "If an alert cannot go out, it waits on your phone and sends when signal returns. You do not have to keep retrying."],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-line-strong/70 pt-4">
              <dt className="font-semibold text-ink">{title}</dt>
              <dd className="mt-1 text-body">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

const VENTURES = [
  {
    name: "Resku",
    href: "#resku",
    sector: "Personal safety",
    status: "In testing ahead of public launch",
    text: "A safety app for individuals and families: shared journeys, automatic crash detection, one-tap SOS and alerts that wait for signal.",
    tone: "bg-resku text-white",
    dim: "text-white/75",
    // the Resku wordmark, drawn in white through its own shape
    mark: <span className="block h-10 w-[131px] bg-white [mask:url(/resku-wordmark.png)_left_center/contain_no-repeat]" />,
  },
  {
    name: "VEYL",
    href: "#veyl",
    sector: "Business operations",
    status: "In development",
    text: "An operations platform for businesses, from enquiries and bookings to records, invoicing and accounts, with AI assistance built in.",
    tone: "bg-night text-paper",
    dim: "text-night-dim",
    mark: <span className="text-[2.2rem] font-semibold leading-none tracking-[0.22em]">VEYL</span>,
  },
];

/** The ventures at a glance, before each one's own section. */
function Portfolio() {
  return (
    <section aria-labelledby="portfolio-title" className="pt-16 md:pt-24">
      <Container>
        <h2 id="portfolio-title" className="sr-only">
          Our ventures
        </h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {VENTURES.map((x, i) => (
            <Reveal as="li" key={x.name} delay={i * 100}>
              <a
                href={x.href}
                className={`group flex h-full min-h-[300px] flex-col rounded-[24px] p-7 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 sm:p-9 ${x.tone}`}
              >
                <span className="flex items-start justify-between gap-6">
                  <span aria-hidden="true">{x.mark}</span>
                  <span className={`font-mono text-[12px] ${x.dim}`}>Venture {String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="mt-auto pt-12">
                  <span className={`block text-[12px] font-semibold uppercase tracking-[0.16em] ${x.dim}`}>
                    {x.sector} · {x.status}
                  </span>
                  <span className="mt-3 block max-w-[46ch] text-[16px] leading-[1.65]">{x.text}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium">
                    <span className="sr-only">{x.name}: </span>
                    Read more
                    <Arrow />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-[13.5px] text-muted">Both ventures are developed and operated by {company.legalName}.</p>
      </Container>
    </section>
  );
}

function Resku() {
  return (
    <section id="resku" aria-labelledby="resku-title" className="py-16 md:py-32">
      <Container>
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Label n="01">Venture</Label>
          </div>
          <div className="md:col-span-8">
            <a href={company.reskuUrl} target="_blank" rel="noopener" className="inline-block" aria-label={`Resku: visit ${host} (opens in a new tab)`}>
              <img src="/resku-wordmark.png" alt="Resku" width={560} height={171} loading="lazy" decoding="async" className="h-11 w-auto md:h-14" />
            </a>
            <div className="mt-8">
              <Status>Personal safety · in testing ahead of public launch</Status>
            </div>
            <h2 id="resku-title" className={`${h2} mt-5 max-w-[20ch]`}>
              Resku: the people closest to you should know first.
            </h2>
            <p className="mt-6 max-w-[60ch] text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-body">
              Resku is the first product built by BharatGrid Systems: a personal safety app for individuals and families. This is the problem it was
              built to solve, and how we approached it. The engineering behind it is described on{" "}
              <a href="/engineering" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                Engineering &amp; Research
              </a>
              .
            </p>
          </div>
        </div>

        <Photo
          img={IMAGES.familyTrip}
          sizes="(min-width: 1240px) 1160px, 100vw"
          ratio="aspect-[4/3] sm:aspect-[16/9]"
          caption="Every journey matters to someone. Resku helps families stay connected along the way."
          className="mt-14 md:mt-20"
        />

        <div className="mt-16 md:mt-20">
          <Chapter n="1.1" label="The problem" title="Help often begins with a phone call that never gets made.">
            <Reveal className={prose}>
              <p>
                When something goes wrong on the road, whether a collision, a breakdown on an empty highway or a journey that runs late into the night,
                the first minutes matter most. Indian law recognises this as the golden hour: the first hour after a traumatic injury, when prompt
                medical care is most likely to prevent death.
              </p>
              <p>
                Yet in those minutes, the people who would act fastest are usually the last to know. Someone who is injured, shaken or out of signal
                cannot always make a call, and families are left waiting for a message that says they have reached.
              </p>
            </Reveal>
            <Reveal className="mt-12 overflow-hidden rounded-[20px] border border-line-strong/70 bg-paper-2 p-8 md:p-10">
              <span aria-hidden="true" className="grow-x mb-8 block h-[3px] w-24 bg-resku" />
              <p className={`${display} text-[clamp(3rem,7vw,5.2rem)] leading-none text-resku`}>1,72,890</p>
              <p className="mt-4 max-w-md text-[17px] leading-[1.6] text-ink">people lost their lives in road accidents in India in 2023, about 474 every day.</p>
              <p className="mt-5 text-[13px] text-muted">
                Source: Ministry of Road Transport and Highways, <cite className="not-italic">Road Accidents in India 2023</cite>.
              </p>
            </Reveal>
          </Chapter>

          <Chapter n="1.2" label="The situation" title="A gap between the moment of need and the people who can respond.">
            <Reveal className={prose}>
              <p>
                Families already look out for one another in informal ways: a call before leaving, a location shared on a messaging app, a request to
                text on arrival. Each depends on someone remembering, having signal and being able to type.
              </p>
              <p>
                Formal assistance exists, from emergency numbers to roadside assistance programmes, but it begins only once someone asks for it. Our
                research into roadside breakdowns kept returning to the same pattern: long waits, unclear responsibility, and people left to manage
                alone, often far from home and late at night.
              </p>
              <p>
                Indian conditions add their own difficulties. Coverage drops out on highways and in the hills, phones aggressively close apps to save
                battery, and everyday potholes and speed breakers produce the kind of jolts that confuse safety systems designed for other roads.
              </p>
            </Reveal>
            <Photo
              img={IMAGES.nightRoad}
              sizes="(min-width: 768px) 760px, 100vw"
              caption="Journeys that run late into the night are when families most want to know someone has reached."
              className="mt-12"
            />
          </Chapter>

          <Chapter n="1.3" label="What we planned" title="Start with the people who care most, and remove the need to ask.">
            <Reveal className={prose}>
              <p>
                We set out to build a safety net that begins with a person’s own circle of family and close contacts, and that keeps working when the
                person cannot reach their phone. Five principles shaped every decision:
              </p>
            </Reveal>
            <ol className="mt-10">
              {PRINCIPLES.map(([title, text], i) => (
                <Reveal as="li" key={title} delay={i * 60} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-[12px] text-resku">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-[17px] font-medium tracking-[-0.01em]">{title}</p>
                    <p className="mt-1.5 text-[15.5px] leading-[1.7] text-body">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Chapter>

          <Chapter n="1.4" label="What we built" title="One app for staying close, and for the moments that matter.">
            <Reveal className="mb-12">
              <ResponseFlow />
            </Reveal>
            <ul className="m-rail m-rail-cards grid gap-10 sm:grid-cols-2">
              {FEATURES.map(([title, text], i) => (
                <Reveal as="li" key={title} delay={(i % 2) * 80} className="max-md:bg-paper max-md:p-6">
                  <span aria-hidden="true" className="block h-[2px] w-8 bg-resku" />
                  <p className="mt-5 text-[18px] font-medium tracking-[-0.015em]">{title}</p>
                  <p className="mt-2 text-[15.5px] leading-[1.7] text-body">{text}</p>
                </Reveal>
              ))}
            </ul>
            <SwipeHint count={FEATURES.length} />
          </Chapter>

          <WomensSafety />

          <Chapter n="1.5" label="How it helps" title="From waiting for a phone call to knowing within moments.">
            <Reveal>
              <table className="block w-full text-left md:table">
                <caption className="sr-only">Everyday moments, before and with Resku</caption>
                <thead className="hidden md:table-header-group">
                  <tr>
                    <th scope="col" className={`pb-5 ${label} text-muted`}>
                      <span className="sr-only">Moment</span>
                    </th>
                    <th scope="col" className={`pb-5 ${label} text-muted`}>
                      Before
                    </th>
                    <th scope="col" className={`pb-5 ${label} text-resku`}>
                      With Resku
                    </th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">
                  {OUTCOMES.map(([moment, before, after]) => (
                    <tr key={moment} className="block border-t border-line py-6 md:table-row md:py-0">
                      <th scope="row" className="block pb-3 text-[16px] font-medium md:table-cell md:w-[24%] md:py-6 md:pr-8 md:align-top">
                        {moment}
                      </th>
                      <td data-label="Before" className={`block pb-3 text-[15.5px] leading-[1.65] text-muted md:table-cell md:w-[34%] md:py-6 md:pr-8 md:align-top ${mobileLabel}`}>
                        {before}
                      </td>
                      <td data-label="With Resku" className={`block text-[15.5px] leading-[1.65] text-ink before:text-resku md:table-cell md:py-6 md:align-top ${mobileLabel}`}>
                        {after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal className="mt-12">
              <a
                href={company.reskuUrl}
                target="_blank"
                rel="noopener"
                className="btn bg-resku text-white before:bg-ink"
              >
                Visit {host}
                <External />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          </Chapter>
        </div>
      </Container>
    </section>
  );
}

function Business() {
  return (
    <section id="veyl" aria-labelledby="veyl-title" className="relative border-t border-line bg-paper-2 py-16 md:py-32">
      {/* old links to /work#resku-business land here */}
      <span id="resku-business" aria-hidden="true" className="absolute top-0" />
      <Container>
        <Reveal className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Label n="02">Venture</Label>
          </div>
          <div className="md:col-span-8">
            <p aria-hidden="true" className="text-[44px] font-semibold leading-none tracking-[0.22em] text-ink md:text-[56px]">VEYL</p>
            <div className="mt-8">
              <Status>Business operations · in development</Status>
            </div>
            <h2 id="veyl-title" className={`${h2} mt-5 max-w-[20ch]`}>
              VEYL: one system for running a business’s day-to-day work.
            </h2>
            <div className="mt-6 max-w-[60ch] space-y-5 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-body">
              <p>
                VEYL is an operations platform for businesses. It brings the day-to-day work of a company, which is often spread across calls,
                messages, registers and spreadsheets, into one system that every member of the team works from, with AI assistance built in for
                routine office work, acting only within limits the owner sets.
              </p>
              <p>
                VEYL was built first for passenger transport operators, and is designed to serve businesses in other industries. It runs on a neutral
                core, with the rules that differ between countries kept separately, so that it can serve businesses in India and beyond. Its architecture is described on{" "}
                <a href="/engineering#operations" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                  Engineering &amp; Research
                </a>
                .
              </p>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-8 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10">
          <Photo
            img={IMAGES.bus}
            sizes="(min-width: 1024px) 700px, 100vw"
            ratio="aspect-[4/3] sm:aspect-[16/10]"
            caption="VEYL began with passenger transport, where bookings, vehicles, drivers and duties have to stay in step."
            className="lg:col-span-7"
          />
          <Reveal delay={120} className="lg:col-span-5">
            <figure className="rounded-[20px] border border-line-strong/70 bg-paper p-4 sm:p-5">
              <OpsViz className="h-auto w-full" />
              <figcaption className="mt-3 px-1 text-[13px] leading-relaxed text-muted">
                An illustration: every change is checked against the person’s role and recorded. A role that isn’t allowed to make a change is refused.
              </figcaption>
            </figure>
          </Reveal>
        </div>
        <ul className="m-rail m-rail-cards mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-16 md:pl-[calc(33.333%+0.833rem)]">
          {BUSINESS.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 80} className="border-t border-line-strong pt-5 max-md:bg-paper max-md:p-6">
              <p className="text-[17px] font-medium tracking-[-0.01em]">{title}</p>
              <p className="mt-2 text-[15.5px] leading-[1.7] text-body">{text}</p>
            </Reveal>
          ))}
        </ul>
        <SwipeHint count={BUSINESS.length} />
        <Reveal className="mt-14 md:pl-[calc(33.333%+0.833rem)]">
          <p className="max-w-[58ch] text-[15.5px] leading-[1.7] text-body">
            Businesses that would like to hear when VEYL is available to them can write to{" "}
            <a href={`mailto:${company.adminEmail}?subject=VEYL`} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
              {company.adminEmail}
            </a>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

function Academy() {
  return (
    <section id="academy" aria-labelledby="academy-title" className="relative overflow-hidden bg-brand py-24 text-white md:py-32">
      <Container>
        <Reveal className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-sage">
              <span className="font-mono font-normal tracking-normal text-mint">04</span>
              <span aria-hidden="true" className="h-px w-6 bg-white/30" />
              Initiative
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="inline-flex items-center gap-2 text-[12px] font-medium text-sage">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{academy.status}</span>
            </p>
            <h2 id="academy-title" className={`${h2} mt-5 max-w-[20ch]`}>
              BharatGrid Academy: how we find and develop people.
            </h2>
            <div className="mt-6 max-w-[60ch] space-y-5 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-sage">
              <p>
                BharatGrid Academy is our professional training and talent development initiative. It trains people properly, puts that training to
                work on real business, and brings them into the company.
              </p>
              <p>
                {academy.notice}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="/academy" className="btn btn-light">
                BharatGrid Academy
                <Arrow />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default function Ventures() {
  return (
    <Layout page="ventures">
      <PageIntro
        crumb="Ventures"
        label="Ventures"
        title={
          <>
            Companies we build, <em className="text-brand">own and operate.</em>
          </>
        }
        lede={
          <p>
            BharatGrid Systems builds its own ventures: Resku, in personal safety, and VEYL, in business operations. Each is developed as a business
            in its own right, with its own brand and direction, on the engineering and research of the group. We also build software for other
            companies under contract.
          </p>
        }
      >
        <nav aria-label="On this page" className="chips mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[14px] md:mt-12">
          {[
            ["#resku", "Resku"],
            ["#veyl", "VEYL"],
            ["#contract", "Contract and B2B engineering"],
            ["#academy", "BharatGrid Academy"],
          ].map(([href, text]) => (
            <a key={href} href={href} className="link-draw pb-0.5 text-muted transition-colors hover:text-ink">
              {text}
            </a>
          ))}
        </nav>
      </PageIntro>
      <Portfolio />
      <Resku />
      <Business />
      <ContractEngineering n="03" />
      <Academy />
      <section aria-labelledby="work-next-title" className="py-20 md:py-28">
        <Container className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Label>Next</Label>
          </div>
          <div className="md:col-span-8">
            <h2 id="work-next-title" className={`${display} max-w-[24ch] text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12]`}>
              Read about the engineering behind our ventures, or talk to us about a project.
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
