import { SiteHeader, TitleBlock } from "@/components/site/Kit";
import { CONTACT, PRIVACY, PROFILE } from "@/data/site";
import { usePageMeta } from "@/hooks/use-page-meta";

const Privacy = () => {
  usePageMeta({ title: `${PRIVACY.title} | ${PROFILE.name}`, description: PRIVACY.description, path: "/privacy" });

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="wrap grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
        <div className="flex min-w-0 flex-col gap-4">
          <h1 className="stretch-75 m-0 text-[clamp(56px,8vw,96px)] font-extrabold leading-[0.9] tracking-[-0.02em]">
            {PRIVACY.title}
          </h1>
          <p className="m-0 max-w-[460px] text-lg leading-[1.55] text-lm-body">{PRIVACY.intro}</p>
          <p className="m-0 font-mono text-xs uppercase text-lm-muted">Updated {PRIVACY.updated}</p>
        </div>
        <div className="flex min-w-0 max-w-[720px] flex-col gap-10">
          {PRIVACY.sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-3">
              <h2 className="stretch-78 m-0 text-[28px] font-extrabold leading-[1.05] md:text-[32px]">{s.title}</h2>
              {s.text.map((t) => (
                <p key={t} className="m-0 text-[17px] leading-[1.6] text-lm-body">
                  {t}
                </p>
              ))}
            </section>
          ))}
          <section className="flex flex-col gap-3">
            <h2 className="stretch-78 m-0 text-[28px] font-extrabold leading-[1.05] md:text-[32px]">Contact</h2>
            <p className="m-0 text-[17px] leading-[1.6] text-lm-body">
              {PROFILE.name}, {PROFILE.location}. Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> about
              anything on this page.
            </p>
          </section>
        </div>
      </main>
      <TitleBlock
        nav
        cells={[
          { label: "Project", value: PROFILE.domain },
          { label: "Page", value: PRIVACY.title },
        ]}
      />
    </div>
  );
};

export default Privacy;
