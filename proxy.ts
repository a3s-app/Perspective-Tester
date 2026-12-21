import { NextResponse, type NextRequest } from "next/server";
import { campaignReviewEnabled } from "@/cms/content/cybersecurity-campaign/review-mode";
import {
  BLOG_PATH, PDF_PATH, REVIEW_PREFIX, REVIEW_PATH_HEADER, isCampaignHtmlPath,
} from "@/cms/content/cybersecurity-campaign/review-routes";

const HUB_PATH = "/resources/accessibility-and-government-software-sales";
const SECTION_REDIRECTS: Record<string, string> = {
  "/resources": HUB_PATH,
  "/resources/accessibility": HUB_PATH,
};

const reviewResponseHeaders = {
  "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

// Only installed in a private review checkout. Existing CMS routes are
// completely untouched and retain their own cache/revalidation policies.
export async function proxy(request: NextRequest) {
  if (!campaignReviewEnabled()) return NextResponse.next();

  const path = request.nextUrl.pathname;
  // The rewrite target is not an alternate public campaign URL.
  if (path === REVIEW_PREFIX || path.startsWith(REVIEW_PREFIX + "/")) {
    return new Response(null, { status: 404, headers: reviewResponseHeaders });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }
  // Section parents of the campaign pages have no page of their own; in
  // review builds send them to the campaign hub unless the CMS has one.
  const sectionTarget = SECTION_REDIRECTS[path];
  if (sectionTarget) {
    try {
      const [{ publishedClient }, { PAGE_QUERY }] = await Promise.all([
        import("@/sanity/client"),
        import("@/sanity/queries"),
      ]);
      if ((await publishedClient.fetch(PAGE_QUERY, { path })) !== null) return NextResponse.next();
      const destination = request.nextUrl.clone();
      destination.pathname = sectionTarget;
      const response = NextResponse.redirect(destination, 307);
      for (const [name, value] of Object.entries(reviewResponseHeaders)) {
        response.headers.set(name, value);
      }
      return response;
    } catch {
      return NextResponse.next();
    }
  }
  if (path !== PDF_PATH && !isCampaignHtmlPath(path)) {
    return NextResponse.next();
  }

  // Proxy cannot authenticate a Next Draft Mode cookie. The original blog
  // route must handle every request carrying it, even a stale/invalid cookie.
  // This means no campaign blog fallback in such a session.
  if (path === BLOG_PATH && request.cookies.has("__prerender_bypass")) {
    return NextResponse.next();
  }

  try {
    const [{ publishedClient }, { PAGE_QUERY, POST_QUERY }] = await Promise.all([
      import("@/sanity/client"),
      import("@/sanity/queries"),
    ]);
    const existing = path === BLOG_PATH
      ? await publishedClient.fetch(POST_QUERY, { slug: path.slice("/blog/".length) })
      : await publishedClient.fetch(PAGE_QUERY, { path });
    // Only a successful, explicit null is evidence that the published record
    // is absent. Errors and unexpected values preserve the original router.
    if (existing !== null) return NextResponse.next();

    if (path === PDF_PATH) {
      const { reportBase64 } = await import("@/cms/content/cybersecurity-campaign/report-bytes");
      const pdf = Uint8Array.from(Buffer.from(reportBase64, "base64"));
      return new Response(request.method === "HEAD" ? null : pdf, {
        headers: {
          ...reviewResponseHeaders,
          "Content-Type": "application/pdf",
          "Content-Disposition": 'inline; filename="Accessibility and Government Software Sales.pdf"',
          "Content-Length": String(pdf.byteLength),
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    // Rewrite to a distinct ALWAYS-dynamic App Router route. Do NOT call
    // connection() conditionally inside the existing ISR route.
    const destination = request.nextUrl.clone();
    destination.pathname = REVIEW_PREFIX + path;
    const upstreamHeaders = new Headers(request.headers);
    upstreamHeaders.set(REVIEW_PATH_HEADER, path);
    const response = NextResponse.rewrite(destination, {
      request: { headers: upstreamHeaders },
    });
    for (const [name, value] of Object.entries(reviewResponseHeaders)) {
      response.headers.set(name, value);
    }
    return response;
  } catch {
    return NextResponse.next();
  }
}

// Must be literal: Next's build-time matcher extraction ignores computed values.
export const config = {
  matcher: [
    "/resources/accessibility/government-software-sales-report",
    "/resources/accessibility/cloud-security-management",
    "/resources/accessibility/endpoint-security",
    "/resources/accessibility/identity-access",
    "/resources/accessibility-and-government-software-sales",
    "/resources/accessibility/industrial-ot-security",
    "/resources/accessibility/network-security",
    "/resources/accessibility/vulnerability-management",
    "/resources/accessibility/zero-trust",
    "/services/accessibility-for-cybersecurity-companies",
    "/services/from-conformance-report-to-fixed-product",
    "/blog/when-security-shuts-people-out-it-stops-being-secure",
    "/resources/accessibility/government-software-sales-report.pdf",
    "/pt-private-campaign-review-462d7544/:path*",
    "/resources",
    "/resources/accessibility",
  ],
};
