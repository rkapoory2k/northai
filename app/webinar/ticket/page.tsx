import type { Metadata } from "next";
import FunnelProvider from "@/components/funnel/FunnelProvider";
import TicketChoice from "@/components/webinar/TicketChoice";
import { CounterLine, TopBar, Testimonials, WebinarLogo } from "@/components/webinar/Chrome";
import HeroVideo from "@/components/HeroVideo";
import { SiteFooter } from "@/components/SiteChrome";
import { LEGAL } from "@/lib/config";
import { WEBINAR, WEBINAR_ORIGIN, webinarWhen } from "@/lib/webinar";
import { registrantCount } from "@/lib/server/webinar";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Choose your ticket | North AI live training",
  robots: { index: false },
  alternates: { canonical: `${WEBINAR_ORIGIN}/ticket` },
};

const STEPS = [
  ["✓", "Your details", "done"],
  ["2", "Choose ticket", "active"],
  ["3", "Confirmation", "todo"],
] as const;

export default async function TicketPage() {
  const count = await registrantCount();
  const w = webinarWhen();
  return (
    <FunnelProvider offer="webinarVip">
      <TopBar>Your seat is reserved. One quick step to finish.</TopBar>
      <WebinarLogo />
      <main className="mx-auto flex max-w-[960px] flex-col items-center gap-6 px-4 pt-6 pb-10 sm:px-6">
        <CounterLine count={count} />
        <ol className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
          {STEPS.map(([n, label, st]) => (
            <li key={label} className={`flex items-center gap-2 rounded-[12px] border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] ${st === "active" ? "border-ink bg-white text-ink" : st === "done" ? "border-line bg-white text-ink" : "border-line text-muted"}`}>
              <span className={`flex size-5 items-center justify-center rounded-full text-[10px] ${st === "todo" ? "bg-ink/8 text-body" : st === "done" ? "bg-mint text-ink" : "bg-ink text-white"}`}>{n}</span>
              {label}
            </li>
          ))}
        </ol>

        <section id="tickets" className="flex w-full flex-col items-center gap-5 rounded-[26px] border border-line bg-white px-4 py-8 text-center shadow-[0_30px_70px_-40px_rgba(10,10,10,0.35)] sm:px-8">
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-violet-deep">To receive the invitation</span>
          <h1 className="m-0 text-[clamp(30px,4vw,44px)] leading-[1.05] font-bold tracking-[-0.03em]">Choose your ticket</h1>
          <p className="m-0 max-w-[520px] text-[16px] leading-normal text-body">
            Watch this short video, then choose how you want to join <strong className="text-ink">{WEBINAR.title}</strong>.
          </p>
          <div className="w-full max-w-[640px]">
            <HeroVideo vimeoId={WEBINAR.ticketVimeoId} title="Choose your ticket" wide />
          </div>
          <div className="w-full pt-2">
            <TicketChoice />
          </div>
        </section>
      </main>

      <Testimonials title="What people are saying" />

      <section className="mx-auto flex max-w-[760px] flex-col items-center gap-5 px-6 pt-6 pb-20 text-center">
        <a href="#tickets" className="btn-dark flex-col gap-0.5 px-9 py-4">
          <span className="text-[16px] font-semibold tracking-[0.02em] uppercase">Go to ticket selection</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/65">Training goes live {w.date}</span>
        </a>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-semibold">
          <span className="size-1.5 rounded-full bg-[#D64545]" /> Goes live {w.day} {w.date} · {w.uk} UK / {w.est} EST / {w.pst} PST
        </span>
        <p className="m-0 max-w-[620px] text-[12.5px] leading-snug text-muted">
          The training is educational and results depend on each brand. The VIP ticket is an optional one-time charge and isn’t required to attend live. VIP purchases are covered by our{" "}
          <a href={LEGAL.terms} className="underline">purchase terms</a>, including a 14-day refund.
        </p>
      </section>
      <SiteFooter termsHref={LEGAL.mainTerms} />
    </FunnelProvider>
  );
}
