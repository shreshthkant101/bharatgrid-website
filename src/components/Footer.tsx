import type { ReactNode } from "react";
import { company, NAV, telHref, type Page } from "../company";
import { Container, External, Logo } from "./ui";

const link = "link-draw text-[14px] text-body transition-colors hover:text-ink";

function Column({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

export function Footer({ page = "home" }: { page?: Page }) {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper-2 pb-12 pt-20 md:pt-24">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a href="/" aria-label="BharatGrid Systems home" className="inline-block">
              <Logo />
            </a>
            <p className="mt-6 max-w-[34ch] font-display text-[1.45rem] leading-[1.3] text-ink">
              An Indian software and AI/ML engineering company, building research-driven products and intelligent systems.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-[1fr_1fr_auto] lg:col-span-7">
            <Column title="Company">
              {NAV.filter((i) => i.page !== "academy").map((item) => (
                <li key={item.href}>
                  <a href={item.href} aria-current={item.page === page ? "page" : undefined} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </Column>
            <Column title="Initiatives">
              <li>
                <a href={company.reskuUrl} target="_blank" rel="noopener" className={`${link} inline-flex items-center gap-1.5`}>
                  Resku <External />
                  <span className="sr-only"> (opens reskuapp.com in a new tab)</span>
                </a>
              </li>
              <li>
                <a href="/work#resku-business" className={link}>
                  Resku Business
                </a>
              </li>
              <li>
                <a href="/academy" aria-current={page === "academy" ? "page" : undefined} className={link}>
                  BharatGrid Academy
                </a>
              </li>
              <li>
                <a href="/academy#programme" className={link}>
                  Business Fellowship Programme ’27
                </a>
              </li>
            </Column>
            {/* Full width on phones and as wide as its email addresses above that, so they never break mid-word. */}
            <Column title="Reach us" className="col-span-2 sm:col-span-1">
              <li>
                <a href={`mailto:${company.email}`} className={link}>
                  {company.email}
                </a>
              </li>
              <li>
                <a href={telHref} className={link}>
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.grievanceEmail}`} className={link}>
                  {company.grievanceEmail}
                </a>
              </li>
              {company.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener me" className={`${link} inline-flex items-center gap-1.5`}>
                    {s.name} <External />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </Column>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-line-strong/70 pt-10 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 text-[13px] leading-relaxed text-muted">
            <p className="font-medium text-ink/80">{company.legalName}</p>
            <p>Registered office: {company.registeredOffice.join(", ")}</p>
            <p>
              Registered as {company.legalName} in {company.registeredYear}.
            </p>
            <p>
              <a href="/privacy" aria-current={page === "privacy" ? "page" : undefined} className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink">
                Privacy notice
              </a>
            </p>
          </div>
          <p lang="hi" className="font-deva text-[clamp(1.4rem,2.4vw,1.9rem)] tracking-[0.02em] text-ink/70" title="The nation's interest above all">
            {company.motto}
          </p>
        </div>
      </Container>
    </footer>
  );
}
