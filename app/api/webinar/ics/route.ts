import { WEBINAR, WEBINAR_ORIGIN, calendarDetails, webinarEnd, webinarStart } from "@/lib/webinar";

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const escIcs = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** Calendar file for Apple Calendar / anything that imports .ics. */
export function GET() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//North AI//Webinar//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:webinar-${stamp(webinarStart())}@north-ai.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(webinarStart())}`,
    `DTEND:${stamp(webinarEnd())}`,
    `SUMMARY:${escIcs(WEBINAR.title)}`,
    `DESCRIPTION:${escIcs(calendarDetails())}`,
    `LOCATION:${escIcs(WEBINAR.joinUrl || "Online")}`,
    `URL:${WEBINAR.joinUrl || WEBINAR_ORIGIN}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Webinar starts in 15 minutes",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: { "content-type": "text/calendar; charset=utf-8", "content-disposition": 'attachment; filename="north-ai-webinar.ics"' },
  });
}
