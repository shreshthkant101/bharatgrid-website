import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Arrow } from "../components/ui";
import { APPLICATIONS_CLOSE, APPLY_URL, BROCHURE, fellowship } from "./config";

interface ApplicationState {
  open: boolean;
  /** whole days left in IST, or null before the browser has checked the time */
  daysLeft: number | null;
}

const IST_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const istDay = (ms: number) => Math.floor((ms + IST_MS) / DAY_MS);

const Ctx = createContext<ApplicationState>({ open: true, daysLeft: null });

/** One clock for the page. The prerendered HTML is the open state; once the
 *  browser runs, it checks the real time and re-checks every 30 seconds, so a
 *  page left open past the deadline closes itself. */
export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  const close = APPLICATIONS_CLOSE.getTime();
  const state: ApplicationState =
    now === null ? { open: true, daysLeft: null } : { open: now < close, daysLeft: Math.max(0, istDay(close) - istDay(now)) };
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export const useApplications = () => useContext(Ctx);

function ArrowNE({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className={`arrow arrow-ne shrink-0 ${className}`}>
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

/** Every application button on the page: Google Forms, in a new tab. After
 *  the deadline it becomes a plain "Applications closed" label. */
export function ApplyButton({
  label = "Apply now",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "light";
  className?: string;
}) {
  const { open } = useApplications();
  if (!open) {
    return (
      <span
        aria-disabled="true"
        className={`inline-flex min-h-[52px] items-center justify-center rounded-full border px-7 text-[15px] font-medium ${
          variant === "light" ? "border-white/30 text-white/70" : "border-ink/20 text-muted"
        } ${className}`}
      >
        Applications closed
      </span>
    );
  }
  return (
    <a href={APPLY_URL} target="_blank" rel="noopener" className={`btn ${variant === "light" ? "btn-light" : "btn-primary"} ${className}`}>
      {label}
      <ArrowNE />
      <span className="sr-only"> (opens the application form in a new tab)</span>
    </a>
  );
}

/** A secondary button that moves within the page. */
export function JumpButton({ href, children, tone = "paper", className = "" }: { href: string; children: ReactNode; tone?: "paper" | "night"; className?: string }) {
  return (
    <a href={href} className={`btn ${tone === "night" ? "btn-outline-light" : "btn-outline"} ${className}`}>
      {children}
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="arrow arrow-down shrink-0">
        <path d="M8 2.5v10M4.5 9 8 12.5 11.5 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </a>
  );
}

/** The applicant brochure as a download, for people to save and pass on. */
export function BrochureLink({ tone = "paper", className = "" }: { tone?: "paper" | "night"; className?: string }) {
  return (
    <a
      href={BROCHURE.href}
      download={BROCHURE.file}
      className={`link-arrow inline-flex items-center gap-2 text-[14px] underline underline-offset-[5px] transition-colors ${
        tone === "night" ? "text-night-dim decoration-white/25 hover:text-white" : "text-body decoration-line-strong hover:text-ink hover:decoration-ink"
      } ${className}`}
    >
      Download the brochure
      <span className="text-[13px] opacity-70">({BROCHURE.size})</span>
    </a>
  );
}

/** The closing date, and how long is left once the browser knows the time. */
export function Deadline({ tone = "paper", className = "" }: { tone?: "paper" | "night"; className?: string }) {
  const { open, daysLeft } = useApplications();
  const muted = tone === "night" ? "text-night-dim" : "text-muted";
  const strong = tone === "night" ? "text-white" : "text-ink";
  if (!open) {
    return (
      <p className={`text-[15px] leading-relaxed ${muted} ${className}`}>
        Applications for {fellowship.short} closed on {fellowship.closes}.
      </p>
    );
  }
  const left = daysLeft === null ? null : daysLeft === 0 ? "Closes tonight" : daysLeft === 1 ? "Closes tomorrow" : `${daysLeft} days left`;
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[14.5px] leading-relaxed ${muted} ${className}`}>
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className="relative flex h-1.5 w-1.5" data-anim="">
          <span className="loop-ping absolute inset-0 rounded-full bg-accent" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        Applications close
      </span>
      <span className={`font-medium ${strong}`}>
        {fellowship.closes}, {fellowship.closesTime}
      </span>
      {left && (
        <span className={`font-medium ${tone === "night" ? "text-[#f0a49f]" : "text-accent-ink"}`} aria-live="polite">
          {left}
        </span>
      )}
    </p>
  );
}

/** The header's compact Apply, on /academy only; gone once applications close. */
export function HeaderApply() {
  const { open } = useApplications();
  if (!open) return null;
  return (
    <a href={APPLY_URL} target="_blank" rel="noopener" className="btn btn-primary min-h-[40px] px-5 text-[14px]">
      Apply
      <Arrow />
      <span className="sr-only"> to {fellowship.short} (opens the application form in a new tab)</span>
    </a>
  );
}
