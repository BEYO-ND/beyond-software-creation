import { NextResponse, type NextRequest } from "next/server";

/**
 * Locale routing proxy (Next 16 replacement for middleware).
 *
 * URL contract (stable, user-selectable, never geo- or Accept-Language-redirected):
 * - `/` and `/anything` (English) are internally rewritten to `/en` and `/en/anything`
 *   so the browser URL, canonical links and `<Link href>` stay clean English URLs.
 * - `/si` and `/si/...` pass straight through to `app/[locale]` with `locale = "si"`.
 * - `/en` or `/en/...` 301-redirect to `/` or `/...` so English has one canonical URL.
 * - Explicit redirects are permanent (301 via NextResponse.redirect status 301).
 */
export function proxy(request: NextRequest): NextResponse {
  const url = request.nextUrl;
  const pathname = url.pathname;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const target = new URL(url.toString());
    target.pathname = pathname === "/en" ? "/" : pathname.slice(3);
    return NextResponse.redirect(target, { status: 301 });
  }

  if (pathname === "/si" || pathname.startsWith("/si/")) {
    return NextResponse.next();
  }

  const rewriteUrl = new URL(url.toString());
  rewriteUrl.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|_next/webpack-hmr|opengraph-image|icon\\.png|apple-icon\\.png|favicon\\.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|txt|xml|json|webmanifest|woff|woff2)$).*)",
  ],
};
