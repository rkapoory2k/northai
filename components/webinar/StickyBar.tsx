"use client";

import { useEffect, useState } from "react";
import { RegisterButton } from "./Registration";

/** Bottom bar that appears once the hero CTA has scrolled out of view. */
export default function StickyBar({ note }: { note: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700 && window.innerHeight + window.scrollY < document.body.scrollHeight - 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink text-white transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!show}>
      <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 px-5 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="size-2 shrink-0 animate-pulse rounded-full bg-mint" />
          <div className="flex min-w-0 flex-col">
            <span className="text-[14px] font-semibold">Last chance to join</span>
            <span className="truncate text-[12px] text-white/65">{note}</span>
          </div>
        </div>
        <RegisterButton className="shrink-0 rounded-full bg-mint px-5 py-2.5 text-[14px] font-semibold text-ink hover:bg-mint-light">Save my spot →</RegisterButton>
      </div>
    </div>
  );
}
