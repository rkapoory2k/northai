"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

export default function Countdown({ startIso, dark = false }: { startIso: string; dark?: boolean }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(new Date(startIso).getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startIso]);

  const ms = left ?? 0;
  const parts: [string, number][] = [
    ["Days", Math.floor(ms / 86_400_000)],
    ["Hrs", Math.floor(ms / 3_600_000) % 24],
    ["Min", Math.floor(ms / 60_000) % 60],
    ["Sec", Math.floor(ms / 1000) % 60],
  ];
  if (left !== null && left <= 0) {
    return <span className="rounded-full bg-mint-light px-4 py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-ink">Live now</span>;
  }
  return (
    <div className="flex gap-2" role="timer" aria-label="Time until the training starts">
      {parts.map(([label, v]) => (
        <div key={label} className={`flex w-[62px] flex-col items-center rounded-[12px] border py-2 ${dark ? "border-white/15 bg-white/5" : "border-line bg-white"}`}>
          <span className="text-[24px] leading-tight font-bold tabular-nums tracking-[-0.02em]">{left === null ? "--" : pad(v)}</span>
          <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${dark ? "text-white/60" : "text-muted"}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}
