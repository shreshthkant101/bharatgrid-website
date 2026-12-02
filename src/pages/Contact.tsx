import type { ReactNode } from "react";
import { company, telHref } from "../company";
import { EnquiryButtons } from "../components/Contract";
import { Layout } from "../components/Layout";
import { Container, display, PageIntro, Reveal } from "../components/ui";

const link = "underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink";

const ROUTES: { title: string; text: string; action: ReactNode }[] = [
  {
    title: "Projects for your company",
    text: "Contract projects and long-term B2B engineering. Tell us what you need built, or ask a question first. Client work is confidential.",
    action: (
      <>
        <EnquiryButtons className="sm:flex-col sm:items-stretch" />
        <a href="/ventures#contract" className={`mt-5 inline-block text-[15px] ${link}`}>
          How we work with companies
        </a>
      </>
    ),
  },
  {
    title: "Corporate, partnership and job enquiries",
    text: "For companies, institutions and potential partners, and anyone interested in working with us.",
    action: (
      <a href={`mailto:${company.adminEmail}`} className={link}>
        {company.adminEmail}
      </a>
    ),
  },
  {
    title: "Consumer enquiries",
    text: "Questions about our products, help using them and other consumer enquiries.",
    action: (
      <a href={`mailto:${company.email}`} className={link}>
        {company.email}
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <Layout page="contact">
      <PageIntro
        crumb="Contact"
        label="Contact"
        title={
          <>
            Get in <em className="text-brand">touch.</em>
          </>
        }
        lede={<p>For project requests, corporate enquiries, partnerships, job opportunities or help with our products, please contact us using the details below.</p>}
      />

      <section aria-labelledby="routes-title" className="py-20 md:py-28">
        <Container>
          <h2 id="routes-title" className="sr-only">
            Who to contact
          </h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ROUTES.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 90} className="group flex flex-col rounded-[20px] border border-line-strong/70 bg-paper p-7 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_24px_50px_-30px_rgb(29_36_32/0.45)] sm:p-8">
                <span aria-hidden="true" className="mb-6 block font-mono text-[12px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className={`${display} text-[1.7rem] leading-tight`}>{r.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-body">{r.text}</p>
                <div className="mt-auto pt-8 text-[16px] text-ink">{r.action}</div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="office-title" className="border-t border-line bg-paper-2 py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <h2 id="office-title" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
              {company.legalName}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-8">
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Registered office</dt>
                <dd className="mt-3 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  <address className="not-italic">
                    {company.registeredOffice.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="block">India</span>
                  </address>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Phone</dt>
                <dd className="mt-3 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  <a href={telHref} className={link}>
                    {company.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Corporate, partnership and job enquiries</dt>
                <dd className="mt-3 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  <a href={`mailto:${company.adminEmail}`} className={link}>
                    {company.adminEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Consumer enquiries</dt>
                <dd className="mt-3 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  <a href={`mailto:${company.email}`} className={link}>
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Grievances</dt>
                <dd className="mt-3 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  <a href={`mailto:${company.grievanceEmail}`} className={link}>
                    {company.grievanceEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Follow us</dt>
                <dd className="mt-3 flex flex-wrap gap-x-6 text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.6] text-ink">
                  {company.social.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noopener me" className={link}>
                      {s.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </Container>
      </section>
    </Layout>
  );
}
