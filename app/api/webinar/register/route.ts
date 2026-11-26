import { after, NextResponse } from "next/server";
import { validateLead } from "@/lib/lead";
import { clientContext, isSameOrigin } from "@/lib/server/request";
import { sendCapiEvent } from "@/lib/server/capi";
import { addRegistrant, sendRegistrationEmail } from "@/lib/server/webinar";
import { WEBINAR } from "@/lib/webinar";

export const runtime = "nodejs";

/** Free webinar registration: save to the registrant list, email a confirmation, send CompleteRegistration to Meta. */
export async function POST(req: Request) {
  if (!isSameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  if (body.company_website) return NextResponse.json({ ok: true });
  if (body.consent !== true) return NextResponse.json({ error: "invalid", errors: { consent: "Please tick the box to continue." } }, { status: 400 });

  const v = validateLead({ name: `${body.firstName ?? ""} ${body.lastName ?? ""}`.trim(), email: body.email, phone: body.phone });
  if (!v.ok) return NextResponse.json({ error: "invalid", errors: v.errors }, { status: 400 });

  const ctx = clientContext(req);
  const sourceUrl = typeof body.sourceUrl === "string" ? body.sourceUrl.slice(0, 500) : ctx.referer;
  const eventId = typeof body.eventId === "string" ? body.eventId.slice(0, 100) : `reg_${crypto.randomUUID()}`;

  after(() =>
    Promise.all([
      addRegistrant(v.lead),
      sendRegistrationEmail(v.lead),
      sendCapiEvent({ eventName: "CompleteRegistration", eventId, sourceUrl, ctx, user: v.lead, customData: { content_name: `Webinar: ${WEBINAR.shortTitle}`, status: "registered" } }),
    ]),
  );
  return NextResponse.json({ ok: true, lead: v.lead });
}
