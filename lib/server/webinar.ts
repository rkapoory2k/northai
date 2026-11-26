import "server-only";
import { splitName, type Lead } from "@/lib/lead";
import { WEBINAR, WEBINAR_ORIGIN, calendarLinks, webinarWhen, agenda } from "@/lib/webinar";
import { sendEmail } from "./email";

const API = "https://api.resend.com";
const key = () => process.env.RESEND_API_KEY;
const audience = () => process.env.WEBINAR_AUDIENCE_ID;

/** Adds the registrant to the Resend "Webinar registrants" list (used for the counter and reminder emails). */
export async function addRegistrant(lead: Lead) {
  if (!key() || !audience()) return console.warn("[webinar] RESEND_API_KEY or WEBINAR_AUDIENCE_ID not set");
  const { first, last } = splitName(lead.name);
  const res = await fetch(`${API}/audiences/${audience()}/contacts`, {
    method: "POST",
    headers: { authorization: `Bearer ${key()}`, "content-type": "application/json" },
    body: JSON.stringify({ email: lead.email, first_name: first, last_name: last, unsubscribed: false }),
    signal: AbortSignal.timeout(10000),
  });
  // An existing contact is fine: they registered twice.
  if (!res.ok && res.status !== 409) console.error("[webinar] add contact failed", res.status, await res.text());
}

/** Real number of registrants (cached for 5 minutes). */
export async function registrantCount(): Promise<number> {
  if (!key() || !audience()) return 0;
  let n = 0;
  let after: string | undefined;
  try {
    for (let page = 0; page < 50; page++) {
      const q = new URLSearchParams({ limit: "100", ...(after ? { after } : {}) });
      const res = await fetch(`${API}/audiences/${audience()}/contacts?${q}`, {
        headers: { authorization: `Bearer ${key()}` },
        next: { revalidate: 300 },
      });
      if (!res.ok) break;
      const body = (await res.json()) as { data: { id: string; unsubscribed?: boolean }[]; has_more?: boolean };
      n += body.data.length;
      if (!body.has_more || !body.data.length) break;
      after = body.data[body.data.length - 1].id;
    }
  } catch (err) {
    console.error("[webinar] count failed", err);
  }
  return n;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Confirmation email to the registrant with the date, calendar links and joining details. */
export async function sendRegistrationEmail(lead: Lead) {
  if (!key()) return;
  const w = webinarWhen();
  const cal = calendarLinks();
  const first = splitName(lead.name).first;
  const when = `${w.longDate} · ${w.uk} UK / ${w.est} EST / ${w.pst} PST`;
  const join = WEBINAR.joinUrl ? `Join here: ${WEBINAR.joinUrl}` : "We'll email you the joining link before we go live.";
  const subject = `You're registered: ${WEBINAR.shortTitle}`;
  const text = [
    `Hi ${first},`,
    "",
    `You're registered for our free live training: ${WEBINAR.title}.`,
    "",
    `When: ${when}`,
    join,
    "",
    "What we'll cover:",
    ...agenda.map((a) => `- ${a.t}`),
    "",
    `Add it to your calendar: ${cal.google}`,
    "",
    "See you there,",
    "North AI",
  ].join("\n");
  const btn = "display:inline-block;padding:12px 20px;border-radius:999px;background:#0A0A0A;color:#fff;text-decoration:none;font-weight:600;font-size:14px;margin:4px 6px 4px 0";
  const html = `<div style="font-family:system-ui,sans-serif;color:#0A0A0A;max-width:560px;line-height:1.5">
<p style="font-family:ui-monospace,monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#2F8F26;margin:0 0 8px">You're registered</p>
<h1 style="font-size:24px;line-height:1.15;margin:0 0 12px">${esc(WEBINAR.title)}</h1>
<p style="margin:0 0 16px;color:#4A4A4A">Hi ${esc(first)}, your seat is confirmed for our free live training.</p>
<div style="background:#F5F5F2;border:1px solid #E7E5DF;border-radius:14px;padding:14px 16px;margin:0 0 16px">
<strong>${esc(w.longDate)}</strong><br>${esc(w.uk)} UK · ${esc(w.est)} EST · ${esc(w.pst)} PST<br>
<span style="color:#4A4A4A">${WEBINAR.joinUrl ? `Join: <a href="${esc(WEBINAR.joinUrl)}">${esc(WEBINAR.joinUrl)}</a>` : "We'll email you the joining link before we go live."}</span>
</div>
<p style="margin:0 0 6px"><strong>Add it to your calendar now</strong>, it's the easiest way not to miss it:</p>
<p style="margin:0 0 18px"><a href="${esc(cal.google)}" style="${btn}">Google Calendar</a><a href="${esc(cal.outlook)}" style="${btn}">Outlook</a><a href="${WEBINAR_ORIGIN}${cal.ics}" style="${btn}">Apple / .ics</a></p>
<p style="margin:0 0 6px"><strong>What we'll cover</strong></p>
<ul style="margin:0 0 18px;padding-left:18px;color:#4A4A4A">${agenda.map((a) => `<li>${esc(a.t)}</li>`).join("")}</ul>
<p style="margin:0;color:#4A4A4A">See you there,<br>North AI</p>
</div>`;
  try {
    await sendEmail({ to: lead.email, subject, html, text, from: process.env.WEBINAR_FROM || "North AI <webinar@updates.north-ai.com>" });
  } catch (err) {
    console.error("[webinar] confirmation email failed", err);
  }
}
