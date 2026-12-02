import type { CSSProperties } from "react";
import { company, enquiry, telHref } from "../company";
import { Arrow, Container, display, h2, Label, Lines, MoreLink, Reveal, SwipeHint } from "./ui";

/* Contract and B2B engineering for other companies. No client is named and no client work is shown:
 * that is the policy the section states. Everything offered here is something the team already builds. */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const CAPABILITIES = [
  ["Mobile apps", "Android and iOS apps, including apps that must keep working in the background, on weak networks and on everyday phones."],
  ["Web platforms and portals", "Business software, customer portals and internal tools, with access controlled by role."],
  ["Backends and data systems", "APIs, databases, cloud infrastructure and the data pipelines behind them, built to be recorded and auditable."],
  ["Applied AI and machine learning", "AI assistants, document and data extraction, and models trained on your data, with privacy designed in."],
  ["Operations software", "Systems that replace calls, spreadsheets and registers with one recorded way of working."],
  ["Maintenance and support", "Looking after software after it launches: fixes, updates and new features as your business changes."],
];

const MODELS = [
  {
    name: "Contract projects",
    text: "A defined piece of work with a written scope, timeline and price, delivered in milestones you review as we go.",
    fit: "For a product, a platform or a system with a clear brief.",
  },
  {
    name: "B2B engineering partnerships",
    text: "A long-term arrangement in which BharatGrid builds, runs and improves software for your business over months or years.",
    fit: "For companies that need engineering without building a team of their own.",
  },
];

const PROCESS = [
  ["Enquiry", "Tell us what you need, by email or phone."],
  ["Scoping", "A conversation to understand the problem, the people who will use the software and the constraints."],
  ["Proposal", "A written proposal: scope, milestones, timeline and price."],
  ["Build", "Delivered in milestones, with regular reviews and working software at each step."],
  ["Handover", "Launch, documentation, and support or ongoing work if you want it."],
];

/** The two buttons a company uses to start: request a project, or ask a question. */
export function EnquiryButtons({ tone = "paper", className = "" }: { tone?: "paper" | "night"; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a href={enquiry.project} className={`btn ${tone === "night" ? "btn-light" : "btn-primary"}`}>
        Request a project
        <Arrow />
        <span className="sr-only"> (opens an email to {company.adminEmail})</span>
      </a>
      <a href={enquiry.query} className={`btn ${tone === "night" ? "btn-outline-light" : "btn-outline"}`}>
        Send a business query
        <Arrow />
        <span className="sr-only"> (opens an email to {company.adminEmail})</span>
      </a>
    </div>
  );
}

function Contactline({ tone = "paper" }: { tone?: "paper" | "night" }) {
  const c = tone === "night" ? "text-night-dim" : "text-muted";
  const l = tone === "night" ? "text-paper underline decoration-white/30 underline-offset-4 hover:decoration-white" : "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink";
  return (
    <p className={`mt-5 text-[14px] leading-relaxed ${c}`}>
      Or write to{" "}
      <a href={`mailto:${company.adminEmail}`} className={l}>
        {company.adminEmail}
      </a>{" "}
      or call{" "}
      <a href={telHref} className={l}>
        {company.phone}
      </a>
      .
    </p>
  );
}

/** The full section: what we take on, how we engage, how a project runs, confidentiality, and the enquiry buttons. */
export function ContractEngineering({ n = "04" }: { n?: string }) {
  return (
    <section id="contract" aria-labelledby="contract-title" className="border-t border-line bg-paper py-16 md:py-28 lg:py-32">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4 md:pt-4">
            <Label n={n}>Contract and B2B engineering</Label>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="contract-title" className={`${h2} max-w-[20ch]`}>
                <Lines lines={["Engineering for", <em className="text-brand">other companies.</em>]} />
              </h2>
            </Reveal>
            <Reveal delay={150} className="mt-6 max-w-[60ch] space-y-4 text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] text-body">
              <p>
                Alongside our own ventures, BharatGrid Systems takes on contract and B2B engineering for companies and institutions: software built to
                your brief by the team that builds Resku and VEYL, held to the same standard.
              </p>
            </Reveal>
            <Reveal delay={220} className="mt-9">
              <EnquiryButtons />
              <Contactline />
            </Reveal>
          </div>
        </div>

        {/* what we take on */}
        <Reveal as="ul" className="m-rail m-rail-cards mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line-strong/70 bg-line-strong/70 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {CAPABILITIES.map(([title, text], i) => (
            <li key={title} {...{ className: "stagger group bg-paper p-7 transition-colors duration-500 hover:bg-sage sm:p-8", style: v({ "--i": i }) }}>
              <span className="font-mono text-[12px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-body">{text}</p>
            </li>
          ))}
        </Reveal>
        <SwipeHint count={CAPABILITIES.length} />

        {/* how we engage */}
        <div className="m-rail mt-12 grid gap-5 md:mt-20 md:grid-cols-2">
          {MODELS.map((m, i) => (
            <Reveal key={m.name} delay={i * 100} className="flex flex-col rounded-[20px] bg-night p-7 text-paper sm:p-9">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-mint">Way of working {i + 1}</p>
              <h3 className={`${display} mt-5 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight`}>{m.name}</h3>
              <p className="mt-4 text-[16px] leading-[1.7] text-night-dim">{m.text}</p>
              <p className="mt-auto border-t border-white/10 pt-5 text-[14px] text-paper/85">{m.fit}</p>
            </Reveal>
          ))}
        </div>
        <SwipeHint count={MODELS.length} />

        {/* how a project runs */}
        <div className="mt-16 md:mt-24">
          <Reveal>
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">How a project runs</h3>
          </Reveal>
          <Reveal as="ol" className="relative mt-8 grid gap-0 md:grid-cols-5 md:gap-6">
            <span aria-hidden="true" className="grow-x absolute left-0 right-[19%] top-[19px] hidden h-px bg-ink/70 md:block" style={v({ "--d": "200ms" })} />
            <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-4 w-px bg-ink/20 md:hidden" />
            {PROCESS.map(([step, text], i) => (
              <li key={step} className="stagger relative grid grid-cols-[40px_1fr] gap-x-4 pb-8 md:block md:pb-0" style={v({ "--i": i })}>
                <span
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-[16px] ${
                    i === PROCESS.length - 1 ? "bg-brand text-paper" : "border border-ink/70 bg-paper text-ink"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="md:mt-5">
                  <h4 className="text-[16px] font-semibold text-ink">{step}</h4>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-body">{text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        {/* confidentiality, and the call to action again */}
        <Reveal className="mt-16 grid gap-10 rounded-[24px] border border-line-strong/70 bg-paper-2 p-7 sm:p-10 md:mt-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand">Confidentiality</p>
            <p className={`${display} mt-4 max-w-[26ch] text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.2]`}>
              Client work stays confidential. We don’t name our clients or show their work without their written permission.
            </p>
            <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.7] text-body">
              That is why you won’t find a client list on this site. If you need one, we will sign a non-disclosure agreement before you share the
              details of your project.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EnquiryButtons className="lg:flex-col lg:items-stretch" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** A shorter version for the home page, pointing to the full section on /ventures. */
export function ContractTeaser() {
  return (
    <section id="for-business" aria-labelledby="for-business-title" className="relative overflow-hidden bg-night py-16 text-paper md:py-28">
      <div aria-hidden="true" className="dot-grid-night pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <Label tone="dim" n="04">
              For businesses
            </Label>
          </Reveal>
          <Reveal>
            <h2 id="for-business-title" className={`${h2} mt-6 max-w-[16ch]`}>
              <Lines lines={["Software for your company,", <em className="text-mint">built by our team.</em>]} />
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-6 max-w-[52ch] text-[17px] leading-[1.75] text-night-dim">
            Alongside our own ventures, we take on contract projects and long-term B2B engineering for companies and institutions. Client work is
            confidential: we don’t name clients or show their work without permission.
          </Reveal>
          <Reveal delay={220} className="mt-9">
            <EnquiryButtons tone="night" />
            <Contactline tone="night" />
          </Reveal>
        </div>
        <Reveal as="ul" className="self-end border-t border-white/15 lg:col-span-5 lg:col-start-8">
          {CAPABILITIES.slice(0, 5).map(([title], i) => (
            <li key={title} {...{ className: "stagger flex items-baseline gap-5 border-b border-white/10 py-4", style: v({ "--i": i }) }}>
              <span className="font-mono text-[12px] text-mint">{String(i + 1).padStart(2, "0")}</span>
              <span className={`${display} text-[1.45rem] leading-snug`}>{title}</span>
            </li>
          ))}
          <li className="pt-6">
            <MoreLink href="/ventures#contract" tone="night">
              How we work with companies
            </MoreLink>
          </li>
        </Reveal>
      </Container>
    </section>
  );
}
