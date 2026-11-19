import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Exact-case redirects for the old capitalised bare URLs (added 18 Nov 2026,
// no-deletion plan). next.config.ts cannot hold these: Next.js matches
// redirect sources case-insensitively, so a "/Services" rule there also
// matches the new lowercase "/services" and loops. Middleware checks the
// pathname with an exact string comparison, so "/services" never matches
// and there is no loop. Only the bare URLs are handled here; subpaths such
// as /Services/ui-ux-design are covered by the :path+ rules in
// next.config.ts, which do not loop because no such lowercase route exists.
const EXACT_REDIRECTS: Record<string, string> = {
  "/Services": "/services",
  "/Services/": "/services",
  "/Service": "/services",
  "/Service/": "/services",
};

export function middleware(request: NextRequest) {
  const destination = EXACT_REDIRECTS[request.nextUrl.pathname];
  if (destination) {
    return NextResponse.redirect(new URL(destination, request.url), 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/Services", "/Services/", "/Service", "/Service/"],
};
