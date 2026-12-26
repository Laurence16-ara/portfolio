/* ==================================================================
   HOMEPAGE — "LM Pipeline" design
   Hero → pipeline-stage stats → work shelf → demos → workflow history
   → inbox reviews → about + questions → book a call → footer.
   All text comes from src/data/site.ts.
   ================================================================== */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import {
  ABOUT,
  AI_AGENT,
  BOOKING,
  CHAT,
  CONTACT,
  DEMOS,
  HISTORY,
  HOME,
  PROFILE,
  REVIEWS,
  SEO,
  STACK,
  VOICE,
  WORK,
  demoProjects,
  getProject,
  type DemoItem,
} from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { cn } from "@/lib/utils";
import { Img, LogoMark, SiteHeader } from "@/components/site/Kit";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/* The growth arrow from the LM logo, on its own */
function GrowthArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" focusable="false">
      <polygon points="4,52 22,24 34,36 46,14 38,8 58,2 54,22 48,18 34,44 22,32 12,52" style={{ fill: "var(--lm-accent)" }} />
    </svg>
  );
}

/* Section label, e.g. "↗ 01 / WORK" */
function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[13px] uppercase tracking-[0.02em]", className)}>↗ {children}</span>;
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="wrap grid gap-10 pb-8 pt-10 md:gap-12 md:pt-16 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col justify-center gap-6 md:gap-7">
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-lm-ink px-3 py-1.5 font-mono text-[11px] uppercase md:text-xs">
          <span className="h-[7px] w-[7px] rounded-full bg-lm-live" aria-hidden="true" />
          {HOME.badge}
        </span>
        <h1 className="stretch-72 m-0 text-[clamp(52px,8.4vw,96px)] font-extrabold leading-[0.9] tracking-[-0.02em]">
          {HOME.headlineLead} <span className="text-[#E84A10]">{HOME.headlineAccent}</span>
          <GrowthArrow className="ml-1.5 inline-block h-[0.62em] w-[0.62em] align-top" />
        </h1>
        <p className="m-0 max-w-[540px] text-[17px] leading-[1.6] text-lm-body md:text-[19px]">{HOME.intro}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#book" className="pill pill-ink">
            Book a discovery call
          </a>
          <a href="#work" className="pill pill-outline">
            See the work
          </a>
        </div>
      </div>

      <div className="relative min-h-[400px] w-full max-w-[440px] overflow-hidden rounded-[28px] bg-lm-ink sm:min-h-[460px] lg:max-w-none">
        <Img
          src={PROFILE.portrait}
          fallback={PROFILE.portraitFallback}
          alt={PROFILE.name}
          eager
          className="absolute inset-0 h-full w-full object-cover object-top grayscale contrast-[1.1]"
        />
        <div className="absolute inset-x-0 bottom-0 h-3.5 bg-lm-accent" aria-hidden="true" />
        <div className="absolute left-4 top-4 flex flex-col gap-0.5 rounded-[14px] bg-lm-paper px-3.5 py-2.5 font-mono text-[11px]">
          <b className="font-sans text-[15px]">Top Rated Plus</b>UPWORK · 100% JSS
        </div>
        {/* On phones and tablets this sits on the left, so the chat button doesn't cover it */}
        <div className="absolute bottom-8 left-4 flex flex-col gap-0.5 rounded-[14px] bg-lm-accent px-3.5 py-2.5 font-mono text-[11px] text-lm-ink lg:left-auto lg:right-4">
          <b className="font-sans text-[22px]">5.0 ★</b>EVERY GHL REVIEW
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats as pipeline stages ---------- */
function Stages() {
  return (
    <section aria-label="Track record" className="wrap pb-16 pt-2 md:pb-20">
      <ol className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 lg:grid-cols-4">
        {HOME.stages.map((s) => (
          <li
            key={s.label}
            className={cn(
              "flex flex-col gap-1 rounded-2xl px-4 py-4 md:px-5",
              s.won ? "bg-lm-accent" : "stage-arrow bg-white",
            )}
          >
            <span className={cn("font-mono text-[10.5px] uppercase md:text-[11px]", !s.won && "text-lm-muted")}>{s.label}</span>
            <b className="stretch-80 text-[26px] font-extrabold md:text-[30px]">{s.value}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Live demo: talk to my Voice AI agent ---------- */
function VoiceDemo() {
  const slotRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const slot = slotRef.current;
    // Skip during prerendering (headless browser) and if it's already loaded
    if (!slot || navigator.webdriver || slot.querySelector("script")) return;
    // GHL's loader renders the widget right where its script tag sits
    const script = document.createElement("script");
    script.src = CHAT.loader;
    script.async = true;
    script.setAttribute("data-resources-url", CHAT.resources);
    script.setAttribute("data-widget-id", VOICE.widgetId);
    slot.appendChild(script);
  }, []);

  return (
    <section id="voice" aria-labelledby="voice-title" className="wrap pb-16 md:pb-20">
      <div className="grid overflow-hidden rounded-[28px] border border-[#DAD8CF] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center gap-5 p-7 md:p-10">
          <Eyebrow className="text-[#E84A10]">{VOICE.eyebrow}</Eyebrow>
          <h2 id="voice-title" className="stretch-80 m-0 text-[clamp(34px,4.6vw,52px)] font-extrabold leading-[0.95] tracking-[-0.01em]">
            {VOICE.title}
          </h2>
          <p className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-lm-body">{VOICE.intro}</p>
          <p className="m-0 max-w-[520px] text-[17px] font-semibold leading-[1.5]">{VOICE.offer}</p>
          <Link to="/ai-agent" className="inline-flex min-h-[44px] items-center self-start text-[17px] font-semibold underline">
            {AI_AGENT.homeLink}
          </Link>
          <p className="m-0 font-mono text-[11.5px] uppercase text-lm-muted">{VOICE.note}</p>
        </div>
        <div className="flex min-h-[380px] items-center justify-center overflow-hidden border-t border-[#DAD8CF] bg-[#FBFAF6] px-2 py-4 sm:min-h-[420px] sm:p-4 lg:border-l lg:border-t-0">
          {/* The GHL widget is ~370px wide, so shrink it a little on narrow phones */}
          <div ref={slotRef} className="flex w-[370px] shrink-0 justify-center max-[430px]:scale-[0.84] max-[360px]:scale-[0.76]" />
        </div>
      </div>
    </section>
  );
}

/* ---------- 01 Work: a shelf of clients, one open at a time ----------
   Phones and tablets: the blocks stack. Desktop: they stand side by side like book spines. */
function Work() {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const blocks = useRef<(HTMLElement | null)[]>([]);
  const { items, next } = WORK;

  const pick = (i: number) => {
    const before = blocks.current[i]?.getBoundingClientRect().top ?? 0;
    flushSync(() => setOpen(i));
    const block = blocks.current[i];
    if (!block) return;
    block.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    // Stacked blocks: the one above just closed, so keep the tapped one on screen
    if (!window.matchMedia?.("(min-width: 1024px)").matches) {
      const target = Math.max(72, Math.min(before, window.innerHeight - block.offsetHeight));
      window.scrollBy({ top: block.getBoundingClientRect().top - target, behavior: "instant" });
    }
  };

  const block = (i: number, name: string, colors: CSSProperties, body: ReactNode) => (
    <article
      key={name}
      ref={(el) => {
        blocks.current[i] = el;
      }}
      className={cn(
        "relative min-w-0 overflow-hidden lg:h-[680px] lg:basis-[72px] lg:transition-[flex-grow] lg:duration-500 xl:basis-[96px]",
        i === open ? "lg:min-w-[640px] lg:grow" : "lg:min-w-[72px] lg:grow-0",
      )}
      style={colors}
    >
      <button
        type="button"
        hidden={i === open}
        aria-expanded={i === open}
        aria-controls={`work-${i}`}
        onClick={() => pick(i)}
        className={cn(
          "stretch-75 h-[76px] w-full items-center whitespace-nowrap px-5 text-left text-[34px] font-extrabold leading-none tracking-[-0.02em] focus-visible:-outline-offset-4 focus-visible:outline-current md:px-10",
          "lg:h-full lg:px-0 lg:pt-8 lg:text-[48px] lg:transition-[padding] lg:[writing-mode:vertical-rl] lg:hover:pt-12 xl:text-[58px]",
          i === open ? "hidden" : "flex",
        )}
      >
        {name}
      </button>
      <div id={`work-${i}`} hidden={i !== open} className="h-full">
        {body}
      </div>
    </article>
  );

  const heading = "stretch-75 m-0 font-extrabold leading-[0.9] tracking-[-0.02em] outline-none";
  const focusRing = "focus-visible:outline-current";

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="wrap flex flex-col gap-3 pb-6 pt-16 md:pb-8 md:pt-20">
        <Eyebrow className="text-[#A83508]">01 / Work</Eyebrow>
        <h2 id="work-title" className={cn("text-balance text-[64px] md:text-[88px] xl:text-[112px]", heading)}>
          {WORK.title}
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row lg:overflow-x-auto">
        {items.map((w, i) =>
          block(
            i,
            w.name,
            { backgroundColor: w.color, color: w.darkText ? "#141414" : "#FFFFFF" },
            <div className="flex h-full flex-col gap-3 px-5 pt-5 md:flex-row md:justify-between md:gap-10 md:px-10 md:pt-12 lg:max-w-[1100px] lg:px-12">
              <div className="flex min-w-0 flex-1 flex-col items-start gap-3 md:gap-5">
                <h3 tabIndex={-1} className={cn("text-[56px] md:text-[64px] lg:text-[52px] xl:text-[82px]", heading)}>
                  {w.name}
                </h3>
                <p className="m-0 max-w-[440px] text-lg leading-[1.4] md:text-[21px]">{w.text}</p>
                <b>{w.note}</b>
                {w.slug ? (
                  <Link
                    to={`/work/${w.slug}`}
                    className={cn("inline-flex min-h-[44px] items-center text-lg font-bold underline", focusRing)}
                    aria-label={`See the project: ${w.name}`}
                  >
                    See the project
                  </Link>
                ) : (
                  <a
                    href={w.href}
                    {...external}
                    className={cn("inline-flex min-h-[44px] items-center text-lg font-bold underline", focusRing)}
                    aria-label={`Visit the ${w.name} site`}
                  >
                    Visit the site
                  </a>
                )}
              </div>
              <div className="shelf-rise relative mx-auto w-full max-w-[350px] shrink-0 md:mx-0 md:w-[350px] lg:w-[300px] xl:w-[350px]">
                <div className="shelf-screen overflow-hidden rounded-t-[36px] border-[10px] border-b-0 border-lm-ink bg-white">
                  <Img
                    src={w.image}
                    alt={`${w.name}, the page on a phone`}
                    className="shelf-page block w-full"
                    style={{ aspectRatio: "538 / 2600", animationPlayState: paused ? "paused" : "running" }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  aria-label={paused ? "Play the page preview" : "Pause the page preview"}
                  className="shelf-pause absolute bottom-3 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-lm-ink text-white focus-visible:outline-white"
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true" focusable="false">
                    {paused ? <path d="M4 2l10 6-10 6z" /> : <path d="M3 2h4v12H3zM9 2h4v12H9z" />}
                  </svg>
                </button>
              </div>
            </div>,
          ),
        )}
        {block(
          items.length,
          next.name,
          { backgroundColor: "#141414", color: "var(--lm-accent)" },
          <div className="shelf-rise flex flex-col items-start gap-6 px-5 pb-10 pt-6 md:px-10 md:pt-12 lg:w-[640px] lg:gap-8 lg:px-12 xl:w-[800px]">
            <h3 tabIndex={-1} className={cn("text-balance text-[66px] md:text-[96px] xl:text-[136px]", heading)}>
              {next.title}
            </h3>
            <a href="#book" className={cn("pill pill-accent min-h-[56px] px-8 text-lg", focusRing)}>
              {next.button}
            </a>
          </div>,
        )}
      </div>
    </section>
  );
}

/* ---------- 02 Demos: one player, one list ---------- */
function DemoVideo({ video, name, active }: { video: NonNullable<DemoItem["video"]>; name: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Picking another demo pauses this one
  useEffect(() => {
    if (!active) ref.current?.pause();
  }, [active]);

  return (
    <div className="relative">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        preload="none"
        controls={started}
        playsInline
        onPlay={() => setStarted(true)}
        aria-label={`${name} demo video`}
        className="block aspect-video w-full bg-lm-ink"
      />
      {!started && (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
          aria-label={`Play the ${name} video, ${video.length}`}
          className="group absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lm-accent transition-transform group-hover:scale-105 md:h-24 md:w-24">
            <svg viewBox="0 0 34 34" className="h-7 w-7 md:h-9 md:w-9" aria-hidden="true">
              <path d="M10 5 L29 17 L10 29 Z" fill="#141414" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

function Demos() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const more = demoProjects.filter((d) => !DEMOS.items.some((i) => i.slug === d.slug));

  // On phones the list sits under the player, so bring the player back into view
  const pick = (i: number) => {
    setActive(i);
    stage.current?.scrollIntoView({ block: "nearest" });
  };

  // Arrow keys, Home and End move through the list
  const onKeyDown = (e: KeyboardEvent) => {
    const last = DEMOS.items.length - 1;
    const next = active === last ? 0 : active + 1;
    const previous = active === 0 ? last : active - 1;
    const target = { ArrowDown: next, ArrowRight: next, ArrowUp: previous, ArrowLeft: previous, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  };

  return (
    <section id="demos" aria-labelledby="demos-title" className="bg-[#E7E5DC]">
      <div className="wrap flex flex-col gap-6 py-16 md:gap-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2.5">
            <Eyebrow className="text-[#A83508]">02 / Demos</Eyebrow>
            <h2 id="demos-title" className="stretch-75 m-0 text-[clamp(40px,5vw,58px)] font-extrabold leading-[0.95]">
              {DEMOS.title}
            </h2>
          </div>
          <p className="m-0 max-w-[430px] text-base leading-[1.55] text-lm-body">{DEMOS.intro}</p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-7">
          <div ref={stage} className="min-w-0 scroll-mt-[88px]">
            {DEMOS.items.map((d, i) => {
              const p = getProject(d.slug);
              if (!p) return null;
              return (
                <div key={d.slug} role="tabpanel" id={`demo-panel-${d.slug}`} aria-labelledby={`demo-tab-${d.slug}`} hidden={i !== active}>
                  <div className="overflow-hidden rounded-[18px] bg-lm-ink md:rounded-[26px]">
                    {d.video ? (
                      <DemoVideo video={d.video} name={p.name} active={i === active} />
                    ) : (
                      <a href={p.primaryLink?.href} {...external} aria-label={`Open the ${p.name} demo`} className="block">
                        <Img
                          src={d.image}
                          alt={`${p.name}, demo build`}
                          className="block aspect-video w-full object-cover"
                          style={{ objectPosition: d.imagePosition ?? "0% 0%" }}
                        />
                      </a>
                    )}
                  </div>
                  <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
                    <div className="flex min-w-0 flex-col gap-1.5">
                      <h3 className="stretch-75 m-0 text-balance text-[28px] font-extrabold leading-[1.02] md:text-[34px]">{d.headline}</h3>
                      <span className="text-base text-lm-body">{p.name}, demo build</span>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2.5">
                      {p.primaryLink && (
                        <a href={p.primaryLink.href} {...external} className="pill pill-ink px-5" aria-label={`Open the ${p.name} demo`}>
                          Open the demo
                        </a>
                      )}
                      <Link to={`/work/${p.slug}`} className="pill pill-outline px-5" aria-label={`How ${p.name} is built`}>
                        How it's built
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div role="tablist" aria-label="Demos" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex min-w-0 flex-col gap-1.5">
            {DEMOS.items.map((d, i) => (
              <button
                key={d.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`demo-tab-${d.slug}`}
                aria-selected={i === active}
                aria-controls={`demo-panel-${d.slug}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => pick(i)}
                className={cn(
                  "grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3.5 rounded-2xl p-2.5 text-left transition-colors lg:grid-cols-[132px_minmax(0,1fr)]",
                  i === active ? "bg-white" : "hover:bg-[#F4F3EE]",
                )}
              >
                <Img
                  src={d.thumb ?? d.image}
                  alt=""
                  className="block aspect-[16/10] w-full rounded-[9px] object-cover"
                  style={{ objectPosition: d.thumb ? undefined : d.imagePosition ?? "0% 0%" }}
                />
                <span className="flex flex-col gap-0.5">
                  <b className="stretch-75 text-[21px] font-extrabold leading-[1.05]">{getProject(d.slug)?.name}</b>
                  <span className="text-sm text-lm-body">{d.business}</span>
                  <span className={cn("font-mono text-[11px] uppercase", i === active ? "text-[#A83508]" : "text-lm-muted")}>
                    {d.video ? `Video · ${d.video.length}` : "Live demo"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {more.length > 0 && (
          <p className="m-0 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] uppercase text-lm-body">
            <span className="text-lm-ink">More demo builds:</span>
            {more.map((d) => (
              <Link key={d.slug} to={`/work/${d.slug}`} className="inline-flex min-h-[32px] items-center underline hover:text-[#A83508]">
                {d.name}
              </Link>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------- 03 History: read it like a workflow ---------- */
function History() {
  return (
    <section id="history" className="wrap grid gap-10 py-16 md:py-[88px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
      <div className="flex min-w-0 flex-col gap-3.5">
        <Eyebrow className="text-[#C2400C]">03 / History</Eyebrow>
        <h2 className="stretch-75 m-0 text-[clamp(40px,4.4vw,52px)] font-extrabold leading-[0.95]">Read it like a workflow.</h2>
        <p className="m-0 text-base leading-[1.6] text-lm-body">
          Each step is a real GHL project. The trigger: a client with leads slipping through.
        </p>
        <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0 font-mono text-xs">
          {STACK.map((s) => (
            <li key={s} className="rounded-full border border-lm-ink px-2.5 py-1.5">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <ol className="m-0 flex min-w-0 list-none flex-col p-0">
        <li className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 md:grid-cols-[40px_minmax(0,1fr)] md:gap-4">
          <div className="flex flex-col items-center">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lm-accent font-mono text-[11px] font-semibold">T</span>
            <span className="w-0.5 flex-1 bg-lm-ink" aria-hidden="true" />
          </div>
          <div className="mb-3.5 flex flex-wrap justify-between gap-2 rounded-[14px] bg-white px-4 py-4 md:px-[18px]">
            <b className="text-[17px]">Trigger: leads going cold</b>
            <span className="font-mono text-xs uppercase text-lm-muted">Every project starts here</span>
          </div>
        </li>
        {HISTORY.map((h) => (
          <li key={h.date + h.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 md:grid-cols-[40px_minmax(0,1fr)] md:gap-4">
            <div className="flex flex-col items-center">
              <span className="mt-[18px] h-3.5 w-3.5 rounded-full border-2 border-lm-ink bg-lm-paper" aria-hidden="true" />
              <span className="w-0.5 flex-1 bg-lm-ink" aria-hidden="true" />
            </div>
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-[14px] bg-white px-4 py-4 md:px-[18px]">
              <span>
                <b className="text-[17px]">{h.title}</b> <span className="text-lm-body">· {h.client}</span>
              </span>
              <span className="font-mono text-xs uppercase text-lm-muted">{h.date}</span>
            </div>
          </li>
        ))}
        <li className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 md:grid-cols-[40px_minmax(0,1fr)] md:gap-4">
          <div className="flex justify-center">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lm-ink font-mono text-[9.5px] text-lm-paper">END</span>
          </div>
          <a href="#book" className="self-center font-mono text-[13px] text-lm-body">
            Next step: your project →
          </a>
        </li>
      </ol>
    </section>
  );
}

/* ---------- 04 Reviews: straight from the inbox ---------- */
function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="border-y border-[#DAD8CF] bg-white">
      <div className="wrap grid gap-10 py-16 md:py-[88px] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
        <div className="flex min-w-0 flex-col gap-3.5">
          <Eyebrow className="text-[#C2400C]">04 / Reviews</Eyebrow>
          <h2 id="reviews-title" className="stretch-75 m-0 text-[clamp(40px,4.4vw,52px)] font-extrabold leading-[0.95]">
            Straight from my inbox.
          </h2>
          <p className="m-0 text-base leading-[1.6] text-lm-body">Verified Upwork reviews from GoHighLevel clients. All 5.0.</p>
          <a
            href={CONTACT.upwork}
            {...external}
            className="inline-flex min-h-[44px] items-center self-start text-base font-semibold underline"
          >
            Check them on Upwork
          </a>
        </div>
        <div className="flex min-w-0 flex-col gap-[18px]">
          {REVIEWS.ghl.map((r, i) => {
            const mine = i % 2 === 1;
            return (
              <figure
                key={r.source + r.text}
                className={cn("m-0 flex max-w-[560px] flex-col gap-1.5", mine ? "items-end self-end" : "self-start")}
              >
                <blockquote
                  className={cn(
                    "m-0 px-5 py-4 text-base leading-[1.55] md:text-[17px]",
                    mine ? "rounded-[20px_20px_6px_20px] bg-lm-accent" : "rounded-[20px_20px_20px_6px] bg-[#EFEEE8]",
                  )}
                >
                  “{r.text}”
                </blockquote>
                <figcaption className="px-2 font-mono text-[11px] uppercase text-lm-muted md:text-xs">
                  {r.source} · ★ {(r.rating ?? 5).toFixed(1)}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 05 About: a GHL contact record, with questions as notes ---------- */
function About() {
  const tag = "rounded-full px-3 py-1.5 font-mono text-xs uppercase";
  return (
    <section id="about" aria-labelledby="about-title" className="wrap flex flex-col gap-7 pt-16 md:gap-11 md:pt-[88px]">
      <div className="flex flex-col gap-3.5">
        <Eyebrow className="text-[#C2400C]">05 / About</Eyebrow>
        <h2
          id="about-title"
          className="stretch-72 text-balance m-0 text-[clamp(48px,6.9vw,88px)] font-extrabold leading-[0.92] tracking-[-0.01em]"
        >
          {ABOUT.title}
        </h2>
      </div>

      <div className="grid items-start gap-3.5 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-5">
        <div className="grid min-w-0 overflow-hidden rounded-[28px] bg-white md:grid-cols-2 lg:grid-cols-1">
          <div className="h-[300px] overflow-hidden bg-lm-accent md:h-full md:min-h-[340px] lg:h-[340px]">
            <Img
              src={PROFILE.portrait}
              fallback={PROFILE.portraitFallback}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-bottom mix-blend-multiply grayscale"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-3.5 p-6">
            <h3 className="stretch-74 m-0 text-[34px] font-extrabold leading-none">{PROFILE.name}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {ABOUT.tags.map((t) => (
                <li key={t} className={cn(tag, "bg-lm-paper")}>
                  {t}
                </li>
              ))}
              <li className={cn(tag, "bg-lm-ink text-lm-paper")}>{ABOUT.status}</li>
            </ul>
            <dl className="m-0">
              {ABOUT.fields.map((f) => (
                <div key={f.label} className="flex flex-col gap-0.5 border-t border-[#DAD8CF] py-3">
                  <dt className="font-mono text-xs uppercase text-lm-muted">{f.label}</dt>
                  <dd className="m-0 text-[17px] font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-col gap-2.5 rounded-[18px] bg-lm-ink px-5 py-6 text-lm-paper md:px-[26px] md:py-7">
            <span className="font-mono text-[13px] uppercase text-[#FF8A5E]">{ABOUT.noteLabel}</span>
            <p className="m-0 text-xl font-medium leading-[1.4] md:text-[23px]">{ABOUT.note}</p>
          </div>
          {ABOUT.questions.map((x) => (
            <div
              key={x.q}
              className="grid gap-2 rounded-[18px] bg-white p-5 md:grid-cols-[250px_minmax(0,1fr)] md:gap-7 md:px-[26px] md:py-[22px]"
            >
              <h3 className="stretch-80 text-balance m-0 text-[23px] font-extrabold leading-[1.1]">{x.q}</h3>
              <p className="m-0 text-base leading-[1.55] text-lm-body md:text-[17px]">{x.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 Book a call ---------- */
function BookCall() {
  // GoHighLevel's script resizes the calendar to its content
  useEffect(() => {
    if (document.querySelector(`script[src="${BOOKING.embedScript}"]`)) return;
    const script = document.createElement("script");
    script.src = BOOKING.embedScript;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // The calendar reports its real height ("highlevel.setHeight"), so the
  // frame grows to fit it and never scrolls inside itself (mainly on phones)
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameHeight, setFrameHeight] = useState(760);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || e.source !== frame.contentWindow) return;
      const data: unknown = e.data;
      if (!Array.isArray(data) || data[0] !== "highlevel.setHeight") return;
      const height = Number((data[1] as { height?: unknown } | undefined)?.height);
      if (Number.isFinite(height) && height > 200) setFrameHeight(Math.ceil(height));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section id="book" aria-labelledby="book-title" className="wrap py-16 md:py-[88px]">
      <div className="grid gap-8 rounded-[24px] bg-lm-accent p-5 sm:p-8 md:rounded-[32px] md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-4">
          <Eyebrow>06 / Book a call</Eyebrow>
          <h2 id="book-title" className="stretch-72 m-0 text-[clamp(44px,5.4vw,64px)] font-extrabold leading-[0.92]">
            Leads going cold? Let's fix that.
          </h2>
          <p className="m-0 text-base leading-[1.6] md:text-[17px]">{BOOKING.intro}</p>
          <ol className="m-0 flex list-none flex-col gap-1.5 p-0 font-mono text-xs uppercase">
            {BOOKING.steps.map((s, i) => (
              <li key={s}>
                {String(i + 1).padStart(2, "0")} · {s}
              </li>
            ))}
          </ol>
          <p className="m-0 font-mono text-[13px]">
            Rather message? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <p className="m-0 text-sm leading-[1.5]">
            I only use your details for our call. <Link to="/privacy" className="underline">Privacy</Link>
          </p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-[20px] bg-white">
          <iframe
            ref={frameRef}
            id="lm-discovery-call"
            src={BOOKING.calendar}
            title="Book a discovery call with Laurence Maligaya"
            scrolling="no"
            style={{ height: frameHeight }}
            className="block w-full overflow-hidden border-0"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const links = [
    { label: "Upwork", href: CONTACT.upwork },
    { label: "LinkedIn", href: CONTACT.linkedin },
    { label: "Facebook", href: CONTACT.facebook },
    { label: "WhatsApp", href: CONTACT.whatsappLink },
  ];
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 pb-10 font-mono text-xs uppercase text-lm-muted">
      <span className="flex items-center gap-2.5">
        <LogoMark className="h-[21px] w-[30px]" />© {new Date().getFullYear()} {PROFILE.name}
      </span>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map((l) => (
          <a key={l.label} href={l.href} {...external} className="inline-flex min-h-[44px] items-center no-underline hover:underline">
            {l.label}
          </a>
        ))}
        <Link to="/privacy" className="inline-flex min-h-[44px] items-center no-underline hover:underline">
          Privacy
        </Link>
      </nav>
    </footer>
  );
}

const Index = () => {
  usePageMeta({ title: SEO.title, description: SEO.description, path: "/" });
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main>
        <Hero />
        <Stages />
        <VoiceDemo />
        <Work />
        <Demos />
        <History />
        <Reviews />
        <About />
        <BookCall />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
