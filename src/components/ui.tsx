import type { CSSProperties, ReactNode } from "react";
import { imgUrl, srcSet, type Img } from "../images";

/** The official wordmark: name with the saffron, navy and green underline from the company letterhead. */
export function Logo({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <span className="inline-flex flex-col">
      <span className={`text-[16px] font-semibold leading-none tracking-[-0.015em] ${tone === "paper" ? "text-paper" : "text-ink"}`}>
        BharatGrid Systems
      </span>
      <TriRule className="mt-[7px] h-[2px] w-full rounded-none" />
    </span>
  );
}

export function TriRule({ className = "h-[3px] w-12" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex overflow-hidden rounded-full ${className}`}>
      <span className="flex-1 bg-saffron" />
      <span className="flex-1 bg-navy" />
      <span className="flex-1 bg-green" />
    </span>
  );
}

type RevealTag = "div" | "li" | "figure" | "section" | "article" | "ol" | "ul" | "dl";

/** Comes into view as it scrolls on screen (src/site/client.ts). Keep it out of every page's first screen.
 *  `variant`: rise (default), fade or scale. Children with .stagger, .line, .draw, .grow-x and .pop follow it in. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant,
  as: Tag = "div",
  style,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "fade" | "scale";
  as?: RevealTag;
  style?: CSSProperties;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  return (
    <Tag data-reveal={variant ?? ""} className={className} style={{ "--delay": `${delay}ms`, ...style } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

/** Heading lines that rise out of a mask, one after another, inside a Reveal. */
export function Lines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="line">
          {/* the trailing space keeps words apart when the heading is read as plain text */}
          <span style={{ "--l": i } as CSSProperties}>
            {line}
            {i < lines.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </>
  );
}

/** Props for a child of a Reveal that comes in after the ones before it. */
export const stagger = (i: number, className = "") => ({ className: `stagger ${className}`, style: { "--i": i } as CSSProperties });

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-10 ${className}`}>{children}</div>;
}

/** Small uppercase section label, optionally with an index number and a short rule. */
export function Label({ children, n, tone = "muted", className = "" }: { children: ReactNode; n?: string; tone?: "muted" | "dim" | "brand"; className?: string }) {
  const color = tone === "dim" ? "text-night-dim" : tone === "brand" ? "text-brand" : "text-muted";
  return (
    <p className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] ${color} ${className}`}>
      {n && <span className={`font-mono text-[12px] font-normal tracking-normal ${tone === "dim" ? "text-mint" : "text-accent-ink"}`}>{n}</span>}
      {n && <span aria-hidden="true" className={`h-px w-6 ${tone === "dim" ? "bg-white/25" : "bg-line-strong"}`} />}
      {children}
    </p>
  );
}

export const display = "font-display font-normal tracking-[-0.015em]";
export const h2 = `${display} text-[clamp(1.95rem,4.4vw,3.6rem)] leading-[1.06]`;

/** A section opening: label, heading (its lines rise in) and an optional introduction. */
export function SectionHead({
  id,
  n,
  label,
  title,
  intro,
  tone = "paper",
  className = "",
}: {
  id: string;
  n?: string;
  label: string;
  title: ReactNode[];
  intro?: ReactNode;
  tone?: "paper" | "night";
  className?: string;
}) {
  return (
    <div className={`grid gap-6 md:grid-cols-12 md:gap-10 ${className}`}>
      <Reveal className="md:col-span-4 md:pt-4">
        <Label n={n} tone={tone === "night" ? "dim" : "muted"}>
          {label}
        </Label>
      </Reveal>
      <div className="md:col-span-8">
        <Reveal>
          <h2 id={id} className={`${h2} max-w-[20ch]`}>
            <Lines lines={title} />
          </h2>
        </Reveal>
        {intro && (
          <Reveal
            delay={150}
            className={`mt-6 max-w-[60ch] text-[clamp(1.02rem,1.3vw,1.125rem)] leading-[1.75] ${tone === "night" ? "text-night-dim" : "text-body"}`}
          >
            {intro}
          </Reveal>
        )}
      </div>
    </div>
  );
}

const TONES = {
  paper: "bg-paper",
  "paper-2": "bg-paper-2",
  night: "bg-night text-paper",
  brand: "bg-brand text-paper",
} as const;

export function Section({ id, children, tone = "paper", className = "" }: { id: string; children: ReactNode; tone?: keyof typeof TONES; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${TONES[tone]} py-16 md:py-28 lg:py-32 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** Opening of an inner page: breadcrumb, label, the page's one h1, its lede, and an illustration beside it on wide screens. */
export function PageIntro({
  crumb,
  label,
  title,
  lede,
  visual,
  children,
}: {
  crumb: string;
  label: string;
  title: ReactNode;
  lede: ReactNode;
  visual?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line pb-12 pt-8 md:pb-24 md:pt-14">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <Container className="relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <li>
              <a href="/" className="link-draw hover:text-ink">
                BharatGrid Systems
              </a>
            </li>
            <li aria-hidden="true" className="text-line-strong">
              /
            </li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className={`mt-9 grid gap-10 md:mt-16 ${visual ? "lg:grid-cols-12 lg:items-center lg:gap-10" : ""}`}>
          <div className={visual ? "lg:col-span-7" : ""}>
            <Label tone="brand">{label}</Label>
            <h1 className={`${display} mt-5 max-w-[17ch] text-[clamp(2.35rem,6vw,5rem)] leading-[1.04]`}>{title}</h1>
            <div className="enter mt-6 max-w-[58ch] text-[clamp(1.04rem,1.5vw,1.25rem)] leading-[1.65] text-body md:mt-8" style={{ "--d": "100ms" } as CSSProperties}>
              {lede}
            </div>
            {children}
          </div>
          {visual && (
            <div className="enter lg:col-span-5" style={{ "--d": "200ms" } as CSSProperties}>
              {visual}
            </div>
          )}
        </div>
      </Container>
    </header>
  );
}

/** A photograph that unveils as it scrolls into view, credited underneath. */
export function Photo({
  img,
  sizes,
  ratio = "aspect-[16/10]",
  caption,
  className = "",
}: {
  img: Img;
  sizes: string;
  ratio?: string;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Reveal className={`photo overflow-hidden rounded-[20px] bg-line ${ratio}`}>
        <img
          src={imgUrl(img, 1200)}
          srcSet={srcSet(img)}
          sizes={sizes}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={img.position ? { objectPosition: img.position } : undefined}
        />
      </Reveal>
      {(caption || img.credit) && (
        <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[12.5px] leading-relaxed text-muted">
          {caption && <span className="max-w-[60ch] text-body">{caption}</span>}
          {img.credit && <span>Photo: {img.credit}, {img.library ?? (img.source === "pexels" ? "Pexels" : "Unsplash")}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className={`arrow shrink-0 ${className}`}>
      <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function External({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" className={`arrow arrow-ne shrink-0 ${className}`}>
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Under a list that becomes a swipeable row on phones. */
export function SwipeHint({ count, tone = "paper" }: { count: number; tone?: "paper" | "night" }) {
  return (
    <p aria-hidden="true" className={`mt-4 flex items-center gap-2 text-[12.5px] md:hidden ${tone === "night" ? "text-night-dim" : "text-muted"}`}>
      Swipe to see all {count}
      <Arrow />
    </p>
  );
}

/** A text link with an arrow, for moving to the next page. */
export function MoreLink({ href, children, className = "", tone = "paper" }: { href: string; children: ReactNode; className?: string; tone?: "paper" | "night" }) {
  return (
    <a
      href={href}
      className={`link-arrow inline-flex items-center gap-2.5 text-[15px] font-medium underline underline-offset-[6px] transition-colors ${
        tone === "night" ? "text-paper decoration-white/30 hover:decoration-white" : "text-ink decoration-line-strong hover:decoration-ink"
      } ${className}`}
    >
      {children}
      <Arrow />
    </a>
  );
}

/** Where a product or initiative stands today, in plain words. */
export function Status({ children, tone = "paper" }: { children: ReactNode; tone?: "paper" | "night" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[12px] font-medium ${tone === "night" ? "text-night-dim" : "text-muted"}`}>
      <span aria-hidden="true" className="relative flex h-1.5 w-1.5" data-anim="">
        <span className="loop-ping absolute inset-0 rounded-full bg-accent" style={{ "--dur": "2.8s" } as CSSProperties} />
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {children}
    </span>
  );
}
