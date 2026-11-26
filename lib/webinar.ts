// Everything about the webinar in one place: date, links, copy and lists.

export const WEBINAR_ORIGIN = "https://webinar.north-ai.com";

export const WEBINAR = {
  title: "How To Tell Which Ads Will Perform Before You Put Them Live",
  /** Shorter form for buttons, emails and calendar entries. */
  shortTitle: "How To Tell Which Ads Will Perform Before They Go Live",
  /** Start time in UTC (ISO). */
  startIso: process.env.NEXT_PUBLIC_WEBINAR_START || "2026-12-17T16:00:00Z", // Thu 17 Dec 2026, 4pm UK (GMT)
  durationMin: Number(process.env.NEXT_PUBLIC_WEBINAR_DURATION_MIN || 60),
  /** Zoom / Meet / Teams link. Shown only on the confirmation page, in calendar invites and emails. */
  joinUrl: process.env.NEXT_PUBLIC_WEBINAR_JOIN_URL || "https://meet.google.com/xrh-jrjr-nef",
  /** Registration counter is only shown once real registrations reach this number. */
  counterMin: 10,
  /** Optional Vimeo videos: register page hero and the ticket page explainer. */
  heroVimeoId: process.env.NEXT_PUBLIC_WEBINAR_HERO_VIMEO_ID || "",
  ticketVimeoId: process.env.NEXT_PUBLIC_WEBINAR_TICKET_VIMEO_ID || "",
  vip: { price: 49, value: 490 },
};

export const webinarStart = () => new Date(WEBINAR.startIso);
export const webinarEnd = () => new Date(webinarStart().getTime() + WEBINAR.durationMin * 60_000);

const fmt = (tz: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, ...opts }).format(webinarStart());
export const webinarWhen = () => ({
  day: fmt("Europe/London", { weekday: "long" }),
  date: fmt("Europe/London", { day: "numeric", month: "short" }),
  longDate: fmt("Europe/London", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  uk: fmt("Europe/London", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "").toUpperCase(),
  est: fmt("America/New_York", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "").toUpperCase(),
  pst: fmt("America/Los_Angeles", { hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", "").toUpperCase(),
});

export function calendarDetails() {
  const w = webinarWhen();
  return [
    WEBINAR.joinUrl ? `Join on Google Meet: ${WEBINAR.joinUrl}` : "We'll email you the joining link before we go live.",
    "",
    `Free live training from North AI: ${WEBINAR.title}.`,
    "",
    "What you'll learn:",
    ...agenda.map((a) => `• ${a.t}`),
    "",
    "Block out the hour and show up 5 minutes early. There's no replay for free tickets.",
    "",
    `${w.longDate} · ${w.uk} UK / ${w.est} EST / ${w.pst} PST`,
  ].join("\n");
}

/** Calendar "Location": a label, not the link (calendars treat it as an address). The link is in the description. */
export const CAL_LOCATION = "Google Meet (link in description)";

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
export function calendarLinks() {
  const s = webinarStart(), e = webinarEnd();
  const g = new URLSearchParams({ action: "TEMPLATE", text: WEBINAR.title, dates: `${stamp(s)}/${stamp(e)}`, details: calendarDetails(), location: CAL_LOCATION });
  const o = new URLSearchParams({ path: "/calendar/action/compose", rru: "addevent", subject: WEBINAR.title, startdt: s.toISOString(), enddt: e.toISOString(), body: calendarDetails(), location: CAL_LOCATION });
  return {
    google: `https://calendar.google.com/calendar/render?${g}`,
    outlook: `https://outlook.live.com/calendar/0/deeplink/compose?${o}`,
    office: `https://outlook.office.com/calendar/0/deeplink/compose?${o}`,
    ics: "/api/webinar/ics",
  };
}

export const agenda = [
  { t: "Why most ads are decided before they go live", d: "The signals that predict whether a creative will be scrolled past, and why they’re visible before you spend a penny." },
  { t: "How to test a creative against the market, not your gut", d: "Read hooks, formats and offers against what’s already winning in your category." },
  { t: "How to build a pre-launch check into your workflow", d: "A simple routine your team can run on every ad, starting next month." },
];

export const takeaways = [
  { t: "A pre-launch creative checklist", d: "The questions to ask of every ad before it gets budget." },
  { t: "How to read outliers in your category", d: "Spot the ads quietly outperforming everything around them, and why they work." },
  { t: "Why good-looking ads often underperform", d: "And what the ads that actually win have in common." },
  { t: "The framework North AI uses", d: "How we predict creative performance for brands before launch." },
];

export const vipItems = [
  { t: "Your full 2027 Creative & Paid Media Strategy", d: "Competitor analysis, key creative trends, 5 data-backed mock-ups and a paid media plan, built for your brand." },
  { t: "30-minute strategy kickoff call", d: "One-to-one with our team to scope your strategy." },
  { t: "Webinar replay", d: "Rewatch the full training any time." },
  { t: "Priority Q&A", d: "Your questions answered first on the live training." },
];

export const freeLimits = ["Attend live on the day only", "No replay after the training", "Standard Q&A queue", "No personalised 2027 strategy"];

export const webinarFaqs: [string, string][] = [
  ["What will I learn on the training?", "How to judge whether an ad will perform before you put budget behind it: the signals that predict performance, how to read them against your market, and how to build a pre-launch check into your team’s workflow."],
  ["Who is it for?", "CMOs, heads of growth, founders and marketing leads at brands running paid social. If you sign off creative or budgets, it’s for you."],
  ["Is it really free?", "Yes. The live training is free. The VIP ticket is an optional upgrade and isn’t needed to attend."],
  ["Is there a replay?", "Replays are only included with the VIP ticket. Free tickets are live only, so block out the time."],
  ["What’s in the VIP ticket?", "Your personalised 2027 Creative & Paid Media Strategy, a 30-minute kickoff call, the replay and priority Q&A, for a one-off $49. It’s refundable within 14 days."],
];

/** Real client testimonials only. The section stays hidden while this list is empty. */
export const testimonials: { name: string; role?: string; quote: string; photo?: string }[] = [];
