/* ==================================================================
   SITE KIT — shared building blocks for every page
   Logo, image with fallback, ink grids, stars, browser frame,
   figures, timeline, spec grid, headers and the title-block footer.
   Text comes from src/data/site.ts.
   ================================================================== */

import { useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { BOOKING, CONTACT, PROFILE, type Shot, type Spec } from "@/data/site";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- LM monogram: L + M with a growth arrow ---------- */
export function LogoMark({ className = "h-8 w-[46px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 295 207" className={className} aria-hidden="true" focusable="false">
      <polygon points="43,15 85,15 50,167 70,167 110,137 132,157 80,207 0,207" fill="#141414" />
      <polygon points="225,115 260,82 268,90 245,207 205,207" fill="#141414" />
      <polygon
        points="90,137 113,80 153,115 228,45 210,32 295,3 277,83 260,70 153,167 113,125"
        style={{ fill: "var(--lm-accent)" }}
      />
    </svg>
  );
}

/* ---------- Image: tries src, then fallback, then a hatched placeholder ---------- */
export function Img({
  src,
  fallback,
  alt,
  className,
  style,
  eager = false,
}: {
  src?: string;
  fallback?: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState<string[]>([]);
  const current = [src, fallback].find((s) => s && !failed.includes(s));

  if (!current) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "ph flex min-h-[200px] items-center justify-center p-4 text-center font-mono text-xs text-lm-muted",
          className,
        )}
        style={style}
      >
        [{alt}]
      </div>
    );
  }

  return (
    <img
      src={current}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed((f) => [...f, current])}
      className={className}
      style={style}
    />
  );
}

/* ---------- Ink grid: cells separated by 1px black rules ---------- */
const AUTO_FIT = "grid-cols-[repeat(auto-fit,minmax(min(var(--min),100%),1fr))]";
const TWO_UP =
  "grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(min(var(--min),100%),1fr))] [&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1";

export function InkGrid({
  min,
  twoUp = false,
  as: Tag = "div",
  className,
  children,
}: {
  /** smallest cell width in px; the grid fits as many columns as it can */
  min?: number;
  /** two columns on phones instead of one */
  twoUp?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  const style = min ? ({ "--min": `${min}px` } as CSSProperties) : undefined;
  return (
    <Tag className={cn("ink-grid", min && (twoUp ? TWO_UP : AUTO_FIT), className)} style={style}>
      {children}
    </Tag>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("stars", className)} aria-label="5 out of 5 stars" role="img">
      ★★★★★
    </span>
  );
}

/* ---------- Orange numbered dot (matches notes to workflow steps) ---------- */
export function NoteNumber({ n }: { n: ReactNode }) {
  return (
    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-lm-ink bg-lm-accent font-mono text-xs font-semibold text-lm-ink">
      {n}
    </span>
  );
}

function LiveTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5">
      <span className="h-[7px] w-[7px] rounded-full bg-lm-live" aria-hidden="true" />
      LIVE
    </span>
  );
}

export function ViewLink({ to, label = "View project", name }: { to: string; label?: string; name: string }) {
  return (
    <Link
      to={to}
      aria-label={`${label}: ${name}`}
      className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 font-mono text-[11.5px] font-semibold uppercase no-underline"
    >
      {label}
      <span className="icon-box bg-lm-accent group-hover:bg-lm-ink group-hover:text-white" aria-hidden="true">
        +
      </span>
    </Link>
  );
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <div className="flex min-w-0 flex-col gap-3.5">
        {eyebrow && <span className="label text-[11.5px] tracking-[0.06em]">{eyebrow}</span>}
        <h2 className="h-section text-[clamp(40px,4.6vw,72px)]">{title}</h2>
      </div>
      {intro && (
        <p className="m-0 max-w-[420px] shrink-0 text-[17px] leading-[1.6] text-lm-body lg:basis-[420px]">{intro}</p>
      )}
    </div>
  );
}

export function SpecGrid({ specs, min = 180, size = "md" }: { specs: Spec[]; min?: number; size?: "sm" | "md" }) {
  return (
    <InkGrid min={min} twoUp>
      {specs.map((s) => (
        <div
          key={s.label}
          className={cn(
            "cell flex min-w-0 flex-col",
            size === "sm" ? "gap-1 px-4 py-3.5" : "gap-1.5 px-4 py-4 md:px-5 md:py-[18px]",
          )}
        >
          <span className="label text-[10.5px]">{s.label}</span>
          <b
            className={cn(
              size === "sm" || s.value.length > 26 ? "text-[15px]" : "text-[15px] md:text-[17px]",
              "leading-snug",
            )}
          >
            {s.stars && <Stars className="mr-1.5" />}
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">
                {s.value}
              </a>
            ) : (
              s.value
            )}
          </b>
        </div>
      ))}
    </InkGrid>
  );
}

/* ---------- Screenshot inside a browser-style frame ---------- */
export function BrowserFrame({
  shot,
  href,
  imgClassName,
  eager,
}: {
  shot: Shot;
  href?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const img = <Img src={shot.src} alt={shot.caption} eager={eager} className={cn("block w-full", imgClassName)} />;
  return (
    <div className="border-[1.5px] border-lm-ink bg-white">
      <div className="flex justify-between gap-3 border-b-[1.5px] border-lm-ink px-3.5 py-2 font-mono text-[10.5px] md:text-[11px]">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="min-w-0 truncate no-underline hover:underline">
            {shot.frame}
          </a>
        ) : (
          <span className="min-w-0 truncate">{shot.frame}</span>
        )}
        <span className="flex shrink-0 items-center gap-4">
          {shot.scroll && <span className="hidden text-lm-muted sm:inline">SCROLL INSIDE ↓</span>}
          {shot.tag ? <span className="uppercase">{shot.tag}</span> : <LiveTag />}
        </span>
      </div>
      {shot.scroll ? (
        <div className="max-h-[480px] overflow-y-auto overscroll-contain md:max-h-[640px]" tabIndex={0}>
          {img}
        </div>
      ) : (
        img
      )}
    </div>
  );
}

export function Figure({
  n,
  shot,
  href,
  imgClassName,
  eager,
}: {
  n: number;
  shot: Shot;
  href?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <BrowserFrame shot={shot} href={href} imgClassName={imgClassName} eager={eager} />
      <figcaption className="font-mono text-[11.5px] text-lm-muted">
        Fig. {n} · {shot.caption}
      </figcaption>
    </figure>
  );
}

/* ---------- Dated steps; the last one is highlighted ---------- */
export function TimelineGrid({
  items,
}: {
  items: { date: string; title: string; text: string; result: string }[];
}) {
  return (
    <InkGrid as="ol" min={220}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li key={it.title} className={cn("flex flex-col gap-2 p-[18px]", last ? "bg-lm-accent" : "bg-white")}>
            <span className={cn("font-mono text-[11px] uppercase", !last && "text-lm-muted")}>
              {pad(i + 1)} · {it.date}
            </span>
            <b className="text-[17px]">{it.title}</b>
            <span className={cn("text-[14.5px] leading-normal", !last && "text-lm-body")}>{it.text}</span>
            <span className="mt-auto pt-1 font-mono text-[11.5px] font-semibold uppercase">{it.result}</span>
          </li>
        );
      })}
    </InkGrid>
  );
}

/* ---------- Header for the homepage and 404 ---------- */
const NAV = [
  { label: "Work", to: "/#work" },
  { label: "Demos", to: "/#demos" },
  { label: "History", to: "/#history" },
  { label: "Reviews", to: "/#reviews" },
  { label: "About", to: "/#about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[#DAD8CF] bg-lm-paper">
      <nav
        aria-label="Main"
        className="wrap flex min-h-[64px] items-center justify-between gap-4 py-2.5 md:min-h-[72px]"
      >
        <Link to="/" className="flex min-w-0 items-center gap-2.5 no-underline md:gap-3.5" onClick={() => setOpen(false)}>
          <LogoMark className="h-7 w-10 shrink-0 md:h-8 md:w-[46px]" />
          <span className="stretch-75 truncate text-[17px] font-extrabold tracking-[-0.01em] sm:text-xl md:text-[23px]">
            {PROFILE.name}
          </span>
        </Link>
        <div className="flex items-center gap-1 md:gap-4 lg:gap-7">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="hidden font-mono text-[13px] no-underline hover:underline md:inline">
              {n.label}
            </Link>
          ))}
          <Link
            to="/#book"
            className="pill pill-accent whitespace-nowrap px-4 text-sm md:px-5 md:text-[15px]"
            onClick={() => setOpen(false)}
          >
            <span className="md:hidden">Book</span>
            <span className="hidden md:inline">
              {BOOKING.button} <span aria-hidden="true">↗</span>
            </span>
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" stroke="#141414" strokeWidth="2" fill="none">
              {open ? <path d="M4 4l14 14M18 4L4 18" /> : <path d="M2 6h18M2 11h18M2 16h18" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-lm-ink bg-lm-paper md:hidden">
          <ul className="wrap flex flex-col py-2">
            {[...NAV, { label: BOOKING.button, to: "/#book" }].map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="stretch-78 flex min-h-[52px] items-center border-b border-lm-rule text-2xl font-extrabold no-underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={CONTACT.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center font-mono text-xs uppercase tracking-[0.08em]"
              >
                Hire me on Upwork ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------- Header for project pages: back, logo, next ---------- */
export function ProjectHeader({ next }: { next: { slug: string; name: string } }) {
  return (
    <header className="sticky top-0 z-40 border-b border-lm-ink bg-lm-paper">
      <nav
        aria-label="Project"
        className="wrap grid min-h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-3 py-2.5 md:min-h-[72px]"
      >
        <Link
          to="/#work"
          className="inline-flex min-h-[44px] items-center gap-2.5 justify-self-start text-[15px] font-semibold no-underline hover:underline"
        >
          <span className="icon-box text-[15px]" aria-hidden="true">
            ←
          </span>
          <span className="hidden sm:inline">All work</span>
          <span className="sm:hidden">Work</span>
        </Link>
        <Link to="/" className="flex items-center gap-3 no-underline" aria-label={`${PROFILE.name}, home`}>
          <LogoMark className="h-7 w-10" />
          <span className="stretch-75 hidden text-[21px] font-extrabold tracking-[-0.01em] md:inline">
            {PROFILE.name}
          </span>
        </Link>
        <Link
          to={`/work/${next.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2.5 justify-self-end text-right text-[15px] font-semibold no-underline hover:underline"
        >
          <span className="hidden lg:inline">Next: {next.name}</span>
          <span className="lg:hidden">Next</span>
          <span className="icon-box text-[15px]" aria-hidden="true">
            →
          </span>
        </Link>
      </nav>
    </header>
  );
}

/* ---------- Footer styled like a drawing's title block ---------- */
export function TitleBlock({ cells, nav = false }: { cells: { label: string; value: string }[]; nav?: boolean }) {
  const linkClass = "inline-flex min-h-[44px] items-center no-underline hover:underline";
  return (
    <footer className="mt-auto border-t border-lm-ink">
      <div className="wrap flex flex-col gap-5 pb-10 pt-8 md:gap-6 md:pb-12 md:pt-10">
        {nav && (
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1 text-[15px] font-medium">
            <Link to="/#work" className={linkClass}>
              Work
            </Link>
            <Link to="/#history" className={linkClass}>
              History
            </Link>
            <Link to="/#book" className={linkClass}>
              {BOOKING.button}
            </Link>
            <Link to="/#reviews" className={linkClass}>
              Reviews
            </Link>
            <Link to="/#about" className={linkClass}>
              About
            </Link>
            {[
              { label: "Upwork", href: CONTACT.upwork },
              { label: "LinkedIn", href: CONTACT.linkedin },
              { label: "Facebook", href: CONTACT.facebook },
            ].map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {l.label}
              </a>
            ))}
            <Link to="/privacy" className={linkClass}>
              Privacy
            </Link>
          </nav>
        )}
        <InkGrid className="grid-cols-2 text-[13px] md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] md:text-sm">
          {cells.map((c, i) => (
            <div
              key={c.label}
              className={cn(
                "cell flex flex-col gap-1 px-3.5 py-3 md:px-4 md:py-3.5",
                cells.length % 2 === 1 && i === cells.length - 1 && "col-span-2 md:col-span-1",
              )}
            >
              <span className="label text-[9.5px] md:text-[10.5px]">{c.label}</span>
              <b>{c.value}</b>
            </div>
          ))}
        </InkGrid>
      </div>
    </footer>
  );
}
