import ConfirmationHello, { KickoffLink } from "./ConfirmationHello";
import { TopBar, Testimonials, WebinarLogo } from "./Chrome";
import Faq from "../Faq";
import { Brands, SiteFooter } from "../SiteChrome";
import { CALENDLY_URL, LEGAL } from "@/lib/config";
import { WEBINAR, calendarLinks, testimonials, webinarFaqs, webinarWhen } from "@/lib/webinar";

function Step({ n, tag, title, sub, children }: { n: number; tag: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section className="flex w-full flex-col items-center gap-5 rounded-[26px] border border-line bg-white px-5 py-9 text-center sm:px-10">
      <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-violet-deep">
        Step {n} <span className="text-muted">· {tag}</span>
      </span>
      <h2 className="m-0 text-[clamp(24px,3vw,32px)] leading-[1.1] font-bold tracking-[-0.025em]">{title}</h2>
      <p className="m-0 max-w-[540px] text-[16px] leading-normal text-body">{sub}</p>
      {children}
    </section>
  );
}

export default function ConfirmationPage({ vip }: { vip: boolean }) {
  const w = webinarWhen();
  const cal = calendarLinks();
  const small = "rounded-full border border-line bg-paper px-4 py-2.5 text-[14px] font-semibold text-ink hover:border-ink hover:text-ink";
  return (
    <>
      <TopBar>You’re registered. Check your inbox for confirmation.</TopBar>
      <WebinarLogo />
      <main className="mx-auto flex max-w-[860px] flex-col items-center gap-6 px-4 pt-8 pb-16 sm:px-6">
        <div className="flex flex-col items-center gap-4 pb-2 text-center">
          <span className="rounded-full bg-mint-light px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-ink">{vip ? "You’re in · VIP" : "You’re in"}</span>
          <h1 className="m-0 text-[clamp(30px,4.4vw,50px)] leading-[1.05] font-bold tracking-[-0.035em] text-balance">
            <ConfirmationHello />
          </h1>
          <p className="m-0 max-w-[620px] text-[17px] leading-normal text-pretty text-body">
            Your seat for <strong className="text-ink">{WEBINAR.title}</strong> is locked in for <strong className="text-ink">{w.longDate}</strong> at {w.uk} UK / {w.est} EST / {w.pst} PST.{" "}
            {vip ? "As a VIP you’ll also get the replay and priority Q&A." : "There’s no replay on the free ticket, so follow the steps below."}
          </p>
        </div>

        {vip && (
          <section className="flex w-full flex-col items-center gap-4 rounded-[26px] bg-ink px-5 py-9 text-center text-white sm:px-10">
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-mint">VIP · Your 2027 strategy</span>
            <h2 className="m-0 text-[clamp(24px,3vw,32px)] leading-[1.1] font-bold tracking-[-0.025em]">Book your 30-minute strategy kickoff</h2>
            <p className="m-0 max-w-[520px] text-[16px] leading-normal text-white/75">We use this call to scope your personalised 2027 Creative &amp; Paid Media Strategy. If you’ve already booked, you’re all set.</p>
            <KickoffLink calendlyUrl={CALENDLY_URL} />
          </section>
        )}

        <Step n={1} tag="Do this now" title="Add the training to your calendar" sub="The number one reason people miss a live training is a missed calendar invite. One click and you’ll get a reminder when it counts.">
          <a href={cal.google} target="_blank" rel="noopener" className="btn-dark flex-col gap-0.5 px-8 py-4">
            <span className="text-[16px] font-semibold uppercase tracking-[0.02em]">Add to Google Calendar</span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/65">One-click setup</span>
          </a>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">Or choose your calendar</span>
          <div className="flex flex-wrap justify-center gap-2">
            <a href={cal.outlook} target="_blank" rel="noopener" className={small}>Outlook.com</a>
            <a href={cal.office} target="_blank" rel="noopener" className={small}>Office 365</a>
            <a href={cal.ics} className={small}>Apple / .ics</a>
          </div>
        </Step>

        <Step n={2} tag="Get ready" title={testimonials.length ? "See what our clients say" : "See who we work with"} sub="Brands use North AI to know which creative will perform before they spend.">
          {!testimonials.length && <div className="w-full [&>section]:pb-0"><Brands /></div>}
        </Step>
        {testimonials.length > 0 && <Testimonials title="" />}

        <Step n={3} tag="Any questions" title="You’ve got questions. We’ve got answers." sub={`Everything you need to know before we go live on ${w.longDate}.`}>
          <div className="w-full text-left"><Faq items={webinarFaqs} /></div>
        </Step>
      </main>
      <SiteFooter termsHref={vip ? LEGAL.terms : LEGAL.mainTerms} />
    </>
  );
}
