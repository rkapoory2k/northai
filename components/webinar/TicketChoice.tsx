"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFunnel } from "../funnel/FunnelProvider";
import { readRegistrant } from "./Registration";
import { CheckIcon, LockIcon } from "../icons";
import { WEBINAR, freeLimits, vipItems } from "@/lib/webinar";
import { LEGAL } from "@/lib/config";

/** The two ticket cards. VIP opens the Stripe checkout (webinarVip offer) with the registrant's details. */
export default function TicketChoice() {
  const router = useRouter();
  const { openAt, openClaim, state } = useFunnel();

  // Ticket selection needs a registration first (except returning from a Stripe redirect).
  useEffect(() => {
    if (!readRegistrant() && !new URLSearchParams(location.search).get("payment_intent_client_secret")) router.replace("/");
  }, [router]);

  const vip = () => {
    if (state.paymentIntentId) return openClaim();
    const reg = readRegistrant();
    if (reg) openAt(2, reg);
    else router.replace("/");
  };

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4 text-left">
      {/* VIP */}
      <div className="relative flex flex-col gap-4 rounded-[20px] border-2 border-ink bg-white p-6 shadow-[0_24px_60px_-28px_rgba(75,30,140,0.45)]">
        <span className="absolute -top-px right-5 rounded-b-[10px] bg-ink px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-mint">Most popular</span>
        <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-body">VIP ticket</span>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">${WEBINAR.vip.value} value</span>
          <div className="flex items-baseline gap-2">
            <span className="text-[48px] leading-none font-extrabold tracking-[-0.04em]">${WEBINAR.vip.price}</span>
            <span className="text-[14px] text-body">one-time VIP upgrade</span>
          </div>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {vipItems.map((it) => (
            <li key={it.t} className="flex gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-mint-light"><CheckIcon size={12} color="#2F8F26" /></span>
              <span className="flex flex-col">
                <span className="text-[15px] font-semibold">{it.t}</span>
                <span className="text-[13.5px] leading-snug text-body">{it.d}</span>
              </span>
            </li>
          ))}
        </ul>
        <button onClick={vip} className="mt-1 flex cursor-pointer flex-col items-center gap-0.5 rounded-[14px] border-0 bg-ink py-3.5 text-white hover:bg-[#2a2a2a]">
          <span className="text-[16px] font-semibold">Confirm VIP ticket · ${WEBINAR.vip.price}</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/65">Instant access</span>
        </button>
        <div className="flex gap-3 rounded-[14px] border border-line bg-paper p-3.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint-light"><CheckIcon size={16} color="#0A0A0A" /></span>
          <p className="m-0 text-[13px] leading-snug text-body">
            <strong className="text-ink">14-day money-back guarantee.</strong> If it isn’t worth it, email{" "}
            <a href={`mailto:${LEGAL.contact}`} className="underline">{LEGAL.contact}</a> within 14 days and we’ll refund you in full.
          </p>
        </div>
        <span className="inline-flex items-center justify-center gap-1.5 font-mono text-[11.5px] text-body"><LockIcon />Secure payment · one-time · no subscription</span>
      </div>

      {/* Regular */}
      <div className="flex flex-col gap-4 rounded-[20px] border border-line bg-paper p-6">
        <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-body">Regular ticket</span>
        <div className="flex items-baseline gap-2">
          <span className="text-[48px] leading-none font-extrabold tracking-[-0.04em]">$0</span>
          <span className="text-[14px] text-body">free admission</span>
        </div>
        <span className="text-[14px] font-semibold">With the regular ticket you:</span>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {freeLimits.map((t) => (
            <li key={t} className="flex gap-3 text-[14px] text-body"><span className="text-muted">—</span>{t}</li>
          ))}
        </ul>
        <a href="/free-confirmation" className="mt-auto flex flex-col items-center gap-0.5 rounded-[14px] border border-line bg-white py-3.5 text-ink hover:border-ink hover:text-ink">
          <span className="text-[16px] font-semibold">Continue with free ticket</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-body">Live only</span>
        </a>
      </div>
    </div>
  );
}
