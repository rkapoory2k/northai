import Image from "next/image";
import { CheckIcon } from "../icons";
import { WEBINAR, testimonials, webinarWhen } from "@/lib/webinar";

export function WebinarLogo() {
  return (
    <div className="flex justify-center pt-7">
      <a href="/" aria-label="North AI webinar home">
        <Image src="/logo-wordmark.png" alt="North AI" width={99} height={26} priority className="block h-[26px] w-auto" />
      </a>
    </div>
  );
}

export function TopBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 bg-ink px-4 py-3 text-center text-[13px] font-semibold tracking-[0.02em] text-white">
      <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-mint"><CheckIcon size={11} color="#0A0A0A" /></span>
      {children}
    </div>
  );
}

export function Eyebrow({ children, tone = "violet" }: { children: React.ReactNode; tone?: "violet" | "green" }) {
  return (
    <span className={`flex items-center justify-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] ${tone === "green" ? "text-green" : "text-violet-deep"}`}>
      <span className="h-px w-8 bg-current opacity-50" />
      {children}
      <span className="h-px w-8 bg-current opacity-50" />
    </span>
  );
}

/** Date + times table: Date / UK / EST / PST. */
export function WhenTable() {
  const w = webinarWhen();
  const cells: [string, string][] = [["Date", `${w.day.slice(0, 3)} ${w.date}`], ["UK", w.uk], ["EST", w.est], ["PST", w.pst]];
  return (
    <div className="grid grid-cols-4 overflow-hidden rounded-[14px] border border-line bg-white">
      {cells.map(([k, v], i) => (
        <div key={k} className={`flex flex-col items-center gap-0.5 px-3 py-2.5 sm:px-5 ${i ? "border-l border-line" : ""}`}>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{k}</span>
          <span className="text-[13.5px] font-semibold whitespace-nowrap">{v}</span>
        </div>
      ))}
    </div>
  );
}

export function CounterLine({ count, dark = false }: { count: number; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${dark ? "text-white/70" : "text-body"}`}>
      <span className="size-1.5 rounded-full bg-green" />
      {count >= WEBINAR.counterMin ? `${count}+ brands already registered` : `Free · Live · ${WEBINAR.durationMin} minutes`}
    </span>
  );
}

/** Real testimonials only; renders nothing until lib/webinar.ts has some. */
export function Testimonials({ title, sub }: { title: string; sub?: string }) {
  if (!testimonials.length) return null;
  return (
    <section className="mx-auto flex max-w-[1000px] flex-col gap-8 px-6 py-[88px]">
      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="h2">{title}</h2>
        {sub && <p className="m-0 text-[17px] text-body">{sub}</p>}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
        {testimonials.map((t) => (
          <figure key={t.name} className="m-0 flex gap-4 rounded-[18px] border border-line bg-white p-5">
            {t.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.photo} alt="" className="size-12 shrink-0 rounded-full object-cover" />
            ) : (
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-mint-light font-semibold">{t.name[0]}</span>
            )}
            <div className="flex flex-col gap-1">
              <figcaption className="text-[15px] font-semibold">{t.name}{t.role && <span className="font-normal text-body"> · {t.role}</span>}</figcaption>
              <blockquote className="m-0 text-[14.5px] leading-snug text-body">{t.quote}</blockquote>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
