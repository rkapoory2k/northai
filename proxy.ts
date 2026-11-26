import { NextResponse, type NextRequest } from "next/server";

/**
 * webinar.north-ai.com serves the pages under /webinar at clean URLs:
 *   webinar.north-ai.com/            → /webinar
 *   webinar.north-ai.com/ticket      → /webinar/ticket
 * On any other host, /webinar/* redirects to the webinar domain (except local/preview testing).
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();
  const { pathname } = req.nextUrl;
  const isWebinarHost = host.startsWith("webinar.");

  if (isWebinarHost) {
    if (pathname === "/webinar" || pathname.startsWith("/webinar/")) {
      const url = req.nextUrl.clone();
      url.pathname = pathname.replace(/^\/webinar/, "") || "/";
      return NextResponse.redirect(url, 308);
    }
    if (pathname === "/terms") return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = `/webinar${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  if ((pathname === "/webinar" || pathname.startsWith("/webinar/")) && host.endsWith("north-ai.com")) {
    return NextResponse.redirect(`https://webinar.north-ai.com${pathname.replace(/^\/webinar/, "") || "/"}${req.nextUrl.search}`, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Pages only: skip API routes, Next internals and files with an extension (images, robots.txt, ...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
