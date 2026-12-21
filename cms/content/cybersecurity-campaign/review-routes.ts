// Data-only manifest shared by Proxy and the isolated renderer; no React imports.
// Keep in sync with pages.tsx and the statically analyzable matcher in proxy.ts.
export const REVIEW_PREFIX = "/pt-private-campaign-review-462d7544";
export const REVIEW_PATH_HEADER = "x-pt-campaign-review-path";
export const PDF_PATH = "/resources/accessibility/government-software-sales-report.pdf";
export const BLOG_PATH = "/blog/when-security-shuts-people-out-it-stops-being-secure";
const paths = new Set<string>([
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
]);
export const CAMPAIGN_HTML_PATHS: readonly string[] = [...paths];
export function isCampaignHtmlPath(path: string) {
  return paths.has(path);
}
