"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { validateLead, type LeadErrors } from "@/lib/lead";
import { getAttribution, newEventId, track } from "@/lib/tracking";
import { LEGAL } from "@/lib/config";
import { ArrowIcon } from "../icons";

export const REG_KEY = "na_webinar_reg";
export type Registrant = { name: string; email: string; phone: string };

export function readRegistrant(): Registrant | null {
  try {
    const raw = localStorage.getItem(REG_KEY) || sessionStorage.getItem(REG_KEY);
    return raw ? (JSON.parse(raw) as Registrant) : null;
  } catch {
    return null;
  }
}

const Ctx = createContext<{ open: () => void } | null>(null);
export const useRegistration = () => useContext(Ctx)!;

export function RegistrationProvider({ title, children }: { title: string; children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <Ctx.Provider value={{ open: () => setOpen(true) }}>
      {children}
      {isOpen && <RegisterModal title={title} onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  );
}

export function RegisterButton({ className, children, sub }: { className?: string; children: ReactNode; sub?: ReactNode }) {
  const { open } = useRegistration();
  return (
    <button type="button" onClick={open} className={`flex cursor-pointer flex-col items-center gap-1 border-0 ${className ?? ""}`}>
      <span className="inline-flex items-center gap-2.5">{children}</span>
      {sub && <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] uppercase opacity-70">{sub}</span>}
    </button>
  );
}

type Errors = LeadErrors & { consent?: string; firstName?: string };
const inputCls =
  "w-full rounded-[12px] border border-line bg-paper px-4 py-[14px] text-[16px] text-ink outline-none transition-colors focus:border-violet focus:bg-white aria-[invalid=true]:border-[#D64545]";

function RegisterModal({ title, onClose }: { title: string; onClose: () => void }) {
  const router = useRouter();
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", phone: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const v = validateLead({ name: `${f.firstName} ${f.lastName}`.trim(), email: f.email, phone: f.phone });
    const errs: Errors = {};
    if (!f.firstName.trim()) errs.firstName = "Please enter your first name.";
    if (!f.lastName.trim()) errs.name = "Please enter your last name.";
    if (!v.ok && v.errors.email) errs.email = v.errors.email;
    if (!v.ok && v.errors.phone) errs.phone = v.errors.phone;
    if (!f.consent) errs.consent = "Please tick the box to continue.";
    if (Object.keys(errs).length || !v.ok) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setBusy(true);
    const eventId = newEventId("reg");
    try {
      const res = await fetch("/api/webinar/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...f, eventId, sourceUrl: location.href, utm: getAttribution(), company_website: honeypot.current?.value || "" }),
      });
      if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        setErrors(data.errors ?? {});
        setBusy(false);
        return;
      }
    } catch {
      // Don't block on a network hiccup; the seat is still shown.
    }
    track("CompleteRegistration", { content_name: title, status: "registered" }, { eventId });
    try {
      const reg = JSON.stringify(v.lead);
      localStorage.setItem(REG_KEY, reg);
      sessionStorage.setItem(REG_KEY, reg);
    } catch {}
    router.push("/ticket");
  }

  const field = (name: "firstName" | "lastName" | "email" | "phone", label: string, type: string, ph: string, ac: string, err?: string) => (
    <label className="flex min-w-0 flex-col gap-[7px]">
      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-body">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={ac}
        placeholder={ph}
        value={f[name]}
        aria-invalid={!!err}
        onChange={(e) => setF({ ...f, [name]: e.target.value })}
        className={inputCls}
      />
      {err && <span className="text-[13px] text-[#B42318]">{err}</span>}
    </label>
  );

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[rgba(10,10,10,0.62)] px-4 py-10 backdrop-blur-[6px]">
      <div role="dialog" aria-modal="true" aria-label="Register for the free training" onClick={(e) => e.stopPropagation()} className="w-full max-w-[520px] overflow-hidden rounded-[26px] bg-white text-ink shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-[26px] py-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-green">Free live training</span>
          <button onClick={onClose} aria-label="Close" className="size-9 cursor-pointer rounded-full border-0 bg-ink/6 text-[20px] leading-none text-ink hover:bg-ink/10">×</button>
        </div>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4 px-[26px] pt-6 pb-7">
          <div className="flex flex-col gap-1.5">
            <h3 className="m-0 text-[26px] leading-[1.08] font-bold tracking-[-0.025em]">Save your free seat</h3>
            <span className="text-[15px] text-body">{title}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {field("firstName", "First name", "text", "Jane", "given-name", errors.firstName)}
            {field("lastName", "Last name", "text", "Smith", "family-name", errors.name)}
          </div>
          {field("email", "Work email", "email", "jane@company.com", "email", errors.email)}
          {field("phone", "Phone number", "tel", "+44 7700 900123", "tel", errors.phone)}
          <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-snug text-body">
            <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-0.5 size-4 shrink-0 accent-[#0A0A0A]" />
            <span>
              Send me the joining details and reminders for this training. I agree to the <a href={LEGAL.mainTerms} target="_blank" rel="noopener" className="underline">Terms</a> and{" "}
              <a href={LEGAL.privacy} target="_blank" rel="noopener" className="underline">Privacy Policy</a>.
            </span>
          </label>
          {errors.consent && <span className="-mt-2 text-[13px] text-[#B42318]">{errors.consent}</span>}
          <input ref={honeypot} name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <button type="submit" disabled={busy} className="mt-1 flex cursor-pointer items-center justify-center gap-3 rounded-full border-0 bg-ink px-7 py-[17px] text-[17px] font-semibold text-white hover:bg-[#2a2a2a] disabled:cursor-wait disabled:opacity-70">
            {busy ? "Saving your seat…" : "Save my seat"} {!busy && <ArrowIcon size={18} />}
          </button>
          <span className="text-center font-mono text-[12px] tracking-[0.04em] text-body">Free · Live · No card needed</span>
        </form>
      </div>
    </div>
  );
}
