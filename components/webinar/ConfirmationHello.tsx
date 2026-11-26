"use client";

import { useEffect, useState } from "react";
import { readRegistrant } from "./Registration";

/** Personalised greeting on the confirmation pages (client-only: details live in this browser). */
export default function ConfirmationHello() {
  const [first, setFirst] = useState("");
  useEffect(() => {
    setFirst(readRegistrant()?.name.split(/\s+/)[0] ?? "");
  }, []);
  return <>Congratulations{first ? `, ${first}` : ""}. You’re officially registered.</>;
}

export function KickoffLink({ calendlyUrl }: { calendlyUrl: string }) {
  const [href, setHref] = useState(calendlyUrl);
  useEffect(() => {
    const r = readRegistrant();
    if (!r) return;
    const q = new URLSearchParams({ name: r.name, email: r.email, a1: r.phone, primary_color: "4b1e8c" });
    setHref(`${calendlyUrl}${calendlyUrl.includes("?") ? "&" : "?"}${q}`);
  }, [calendlyUrl]);
  return (
    <a href={href} target="_blank" rel="noopener" className="btn-dark gap-2 px-6 py-3.5 text-[16px]">
      Book my strategy kickoff →
    </a>
  );
}
