import type { Metadata } from "next";
import Countdown from "@/components/webinar/Countdown";
import StickyBar from "@/components/webinar/StickyBar";
import { RegisterButton, RegistrationProvider } from "@/components/webinar/Registration";
import { CounterLine, Eyebrow, Testimonials, WebinarLogo, WhenTable } from "@/components/webinar/Chrome";
import HeroVideo from "@/components/HeroVideo";
import { Brands, SiteFooter } from "@/components/SiteChrome";
import { CheckIcon } from "@/components/icons";
import { LEGAL } from "@/lib/config";
import { WEBINAR, WEBINAR_ORIGIN, agenda, takeaways, webinarWhen } from "@/lib/webinar";
import { registrantCount } from "@/lib/server/webinar";

export const revalidate = 300;

const description = "Free live training from North AI: the signals that predict ad performance, and how to check every creative before it gets budget.";
export const metadata: Metadata = {
  title: `${WEBINAR.title} | Free live training`,
  description,
  alternates: { canonical: `${WEBINAR_ORIGIN}/` },
  openGraph: { title: WEBINAR.title, description, url: `${WEBINAR_ORIGIN}/`, siteName: "North AI", type: "website" },
};

export default async function WebinarPage() {
  const count = await registrantCount();
  const w = webinarWhen();
  const cta = (big = false) => (
    <RegisterButton
      className={`rounded-full bg-ink text-white shadow-[0_18px_40px_-18px_rgba(10,10,10,0.7)] hover:bg-[#2a2a2a] ${big ? "px-10 py-4 text-[18px]" : "px-8 py-3.5 text-[16px]"} font-semibold tracking-[0.02em] uppercase`}
      sub={<CounterLine count={count} dark />}
    >
      Register my free seat <span aria-hidden>→</span>
    </RegisterButton>
  );

  return (
    <RegistrationProvider title={WEBINAR.title}>
      <WebinarLogo />
      <main>
        {/* Hero */}
        <section className="mx-auto flex max-w-[960px] flex-col items-center gap-5 px-6 pt-7 pb-16 text-center sm:gap-6 sm:pt-10">
          <Eyebrow>Free live training</Eyebrow>
          <h1 className="m-0 text-[clamp(32px,4.8vw,56px)] leading-[1.04] font-bold tracking-[-0.035em] text-balance">
            How To Tell Which Ads <span className="highlight">Will Perform</span> Before You Put Them Live
          </h1>
          <p className="m-0 max-w-[640px] text-[15px] leading-normal text-pretty text-body sm:text-[17px]">
            From <strong className="text-ink">North AI</strong>, the creative strategy team behind campaigns for brands like Charles Tyrwhitt and Paris Saint-Germain.
          </p>
          {WEBINAR.heroVimeoId ? (
            <HeroVideo vimeoId={WEBINAR.heroVimeoId} title={WEBINAR.title} />
          ) : (
            <div className="dots-dark relative flex w-full max-w-[640px] flex-col items-center gap-3 overflow-hidden rounded-[24px] bg-ink px-5 py-6 text-white sm:gap-5 sm:px-6 sm:py-10 shadow-[0_30px_70px_-30px_rgba(10,10,10,0.7)]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                <span className="size-1.5 animate-pulse rounded-full bg-mint" /> Live training
              </span>
              <span className="text-[clamp(28px,4vw,40px)] leading-none font-bold tracking-[-0.03em]">{w.day} {w.date}</span>
              <span className="font-mono text-[11.5px] tracking-[0.04em] text-white/70 sm:text-[13px] sm:tracking-[0.06em]">{w.uk} UK · {w.est} EST · {w.pst} PST</span>
              <div className="hidden flex-wrap justify-center gap-2 sm:flex">
                {["Free", `${WEBINAR.durationMin} minutes`, "Live Q&A", "Online"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[12.5px] text-white/80">{t}</span>
                ))}
              </div>
            </div>
          )}
          {cta(true)}
          <Countdown startIso={WEBINAR.startIso} />
          <WhenTable />
        </section>

        <Brands />

        {/* What we'll cover */}
        <section className="border-t border-line bg-white">
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-10 px-6 py-[88px]">
            <h2 className="h2 text-center">What we’ll cover</h2>
            <div className="flex w-full flex-col border-t border-line">
              {agenda.map((a, i) => (
                <div key={a.t} className="grid grid-cols-[56px_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[88px_1fr]">
                  <span className="text-[34px] leading-none font-extrabold tracking-[-0.04em] text-violet">0{i + 1}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="m-0 text-[19px] font-semibold tracking-[-0.015em]">{a.t}</h3>
                    <p className="m-0 text-[15.5px] leading-normal text-body">{a.d}</p>
                  </div>
                </div>
              ))}
            </div>
            {cta()}
          </div>
        </section>

        {/* What you'll take home */}
        <section className="border-y border-line">
          <div className="mx-auto flex max-w-[880px] flex-col items-center gap-10 px-6 py-[88px]">
            <h2 className="h2 text-center">What you’ll take home</h2>
            <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-3.5">
              {takeaways.map((t) => (
                <div key={t.t} className="flex flex-col gap-2.5 rounded-[18px] border border-line bg-white p-6">
                  <span className="flex size-8 items-center justify-center rounded-[9px] bg-ink"><CheckIcon size={15} /></span>
                  <h3 className="m-0 text-[17px] font-semibold tracking-[-0.01em]">{t.t}</h3>
                  <p className="m-0 text-[15px] leading-normal text-body">{t.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials title="Proof it works" />

        {/* Final CTA */}
        <section className="mx-auto flex max-w-[760px] flex-col items-center gap-7 px-6 py-[96px] text-center">
          <h2 className="h2">Know which ads will win, before you spend.</h2>
          {cta(true)}
          <Countdown startIso={WEBINAR.startIso} />
        </section>
      </main>
      <SiteFooter termsHref={LEGAL.mainTerms} />
      <div className="h-16" />
      <StickyBar note={`Free live training · ${w.day} ${w.date}, ${w.uk} UK`} />
    </RegistrationProvider>
  );
}
