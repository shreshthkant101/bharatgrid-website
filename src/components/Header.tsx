import type { ReactNode } from "react";
import { company, enquiry, NAV, telHref, type Page } from "../company";
import { Container, Logo } from "./ui";

/** Markup only: the menu toggle and the scrolled border are added by src/site/client.ts on every page.
 *  `action`: a page's own call to action, kept in reach in the sticky header. */
export function Header({ page = "home", action }: { page?: Page; action?: ReactNode }) {
  return (
    <header
      data-header=""
      className="group sticky top-0 z-50 border-b border-transparent transition-colors duration-300 data-[open]:border-line data-[scrolled]:border-line"
    >
      {/* the frosted background sits on its own layer: a blur on the header itself would trap the fixed phone menu inside it */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-paper/85 backdrop-blur-xl backdrop-saturate-150 group-data-[open]:bg-paper" />
      <Container className="flex h-[64px] items-center justify-between md:h-[72px]">
        <a href="/" aria-label="BharatGrid Systems home" aria-current={page === "home" ? "page" : undefined} className="shrink-0">
          <Logo />
        </a>

        <div className="ml-auto flex items-center gap-8">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={item.page === page ? "page" : undefined}
                    className="link-draw pb-1 text-[14px] text-ink/70 transition-colors hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-brand"
                  >
                    {item.short ?? item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {action}
        </div>

        <button
          type="button"
          data-menu-button=""
          className="-mr-2 ml-2 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Open menu"
        >
          <span className="relative block h-3 w-[18px]">
            <span className="absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-300 group-data-[open]:top-[5px] group-data-[open]:rotate-45" />
            <span className="absolute left-0 top-[10px] h-[1.5px] w-full bg-ink transition-transform duration-300 group-data-[open]:top-[5px] group-data-[open]:-rotate-45" />
          </span>
        </button>
      </Container>

      {/* reading progress, where the browser can draw it from scroll alone (index.css) */}
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-[2px] bg-brand" />

      <nav
        id="mobile-nav"
        aria-label="Menu"
        hidden
        className="fixed inset-x-0 bottom-0 top-[64px] overflow-y-auto overscroll-contain border-t border-line bg-paper md:top-[72px] lg:hidden"
      >
        <Container className="flex min-h-full flex-col pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="pt-2">
            {NAV.map((item, i) => (
              <li key={item.href} className="border-b border-line last:border-b-0">
                <a
                  href={item.href}
                  aria-current={item.page === page ? "page" : undefined}
                  className="flex items-baseline gap-4 py-4 font-display text-[1.6rem] leading-tight text-ink aria-[current=page]:text-brand"
                >
                  <span aria-hidden="true" className="w-6 font-mono text-[12px] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10">
            <a href={enquiry.project} className="btn btn-primary w-full">
              Request a project
            </a>
            <div className="mt-6 grid grid-cols-[1fr_auto] gap-5 border-t border-line pt-6 text-[14px]">
              <a href={`mailto:${company.adminEmail}`} className="text-body">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Email</span>
                <span className="mt-1 block text-ink">{company.adminEmail}</span>
              </a>
              <a href={telHref} className="text-body">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Call</span>
                <span className="mt-1 block text-ink">{company.phone}</span>
              </a>
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
}
