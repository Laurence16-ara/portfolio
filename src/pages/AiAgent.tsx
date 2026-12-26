/* AI AGENT CASE STUDY: /ai-agent. Text comes from AI_AGENT in src/data/site.ts. */

import { Link } from "react-router-dom";
import { SiteHeader, TitleBlock } from "@/components/site/Kit";
import { AI_AGENT, BOOKING, PROFILE } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";
import { cn } from "@/lib/utils";

const AiAgent = () => {
  usePageMeta({ title: `${AI_AGENT.metaTitle} | ${PROFILE.name}`, description: AI_AGENT.description, path: "/ai-agent" });

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="wrap flex flex-col gap-10 pb-14 pt-9 md:gap-16 md:pb-20 md:pt-16">
        <div className="flex flex-col items-start gap-5">
          <h1 className="stretch-70 m-0 text-balance text-[clamp(60px,10vw,128px)] font-extrabold leading-[0.88] tracking-[-0.01em]">
            {AI_AGENT.title}
          </h1>
          <p className="m-0 max-w-[680px] text-lg leading-normal md:text-[21px]">{AI_AGENT.intro}</p>
          <Link to="/#voice" className="pill pill-ink min-h-[52px]">
            {AI_AGENT.tryButton}
          </Link>
        </div>

        <ol aria-label="The call" className="m-0 flex list-none flex-col gap-4 p-0 md:gap-[18px]">
          {AI_AGENT.call.map((t) => (
            <li
              key={t.text}
              className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center lg:gap-10"
            >
              <p
                className={cn(
                  "m-0 max-w-[86%] rounded-[20px] px-[18px] py-3.5 text-[17px] font-medium leading-[1.4] md:max-w-[560px] md:px-6 md:py-[18px] md:text-[21px]",
                  t.from === "ai" ? "justify-self-start bg-white" : "justify-self-end bg-[#DEDCD2]",
                )}
              >
                <span className="sr-only">{t.from === "ai" ? "AI: " : "Me: "}</span>
                {t.text}
              </p>
              {t.note && (
                <div className="ml-7 rounded-2xl bg-lm-accent px-[18px] py-4 md:max-w-[560px] lg:ml-0">
                  <b className="block text-lg leading-tight">{t.note.title}</b>
                  <span className="text-base leading-[1.4]">{t.note.text}</span>
                </div>
              )}
            </li>
          ))}
        </ol>

        <section aria-labelledby="broke-title" className="flex flex-col gap-6">
          <h2
            id="broke-title"
            className="stretch-74 m-0 text-balance text-[clamp(44px,5.7vw,72px)] font-extrabold leading-[0.94] tracking-[-0.01em]"
          >
            {AI_AGENT.brokeTitle}
          </h2>
          <div className="grid gap-3.5 md:grid-cols-3">
            {AI_AGENT.broke.map((b) => (
              <div key={b.title} className="flex flex-col gap-2 rounded-[20px] bg-white p-6">
                <h3 className="stretch-78 m-0 text-balance text-[27px] font-extrabold leading-[1.05] tracking-[-0.01em]">
                  {b.title}
                </h3>
                <p className="m-0 text-[17px] leading-[1.55] text-lm-body">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-label={BOOKING.button}
          className="flex flex-col items-start gap-6 rounded-[28px] bg-lm-accent p-6 md:rounded-[32px] md:p-11 lg:flex-row lg:items-center lg:justify-between"
        >
          <h2 className="stretch-74 m-0 text-balance text-[clamp(40px,4.7vw,60px)] font-extrabold leading-[0.94] tracking-[-0.01em]">
            {AI_AGENT.cta}
          </h2>
          <Link to="/#book" className="pill pill-ink min-h-[52px] shrink-0">
            {BOOKING.button}
          </Link>
        </section>
      </main>
      <TitleBlock
        nav
        cells={[
          { label: "Project", value: PROFILE.domain },
          { label: "Page", value: "My AI agent" },
        ]}
      />
    </div>
  );
};

export default AiAgent;
