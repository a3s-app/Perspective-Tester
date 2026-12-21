import type { ReactNode } from "react";
import { Footer1 } from "@/components/pro-blocks/landing-page/footers/footer-1";
import { LpNavbar1 } from "@/components/pro-blocks/landing-page/lp-navbars/lp-navbar-1";
import { campaignReviewEnabled } from "@/cms/content/cybersecurity-campaign/review-mode";

// Private campaign review only: never shown in Vercel production.
const reviewNavItems = () =>
  campaignReviewEnabled()
    ? [{ label: "Cybersecurity", href: "/resources/accessibility-and-government-software-sales" }]
    : [];

export function SiteShell({ children, hideCopyrightYear = false }: { children: ReactNode; hideCopyrightYear?: boolean }) {
  return (
    <>
      <LpNavbar1 extraItems={reviewNavItems()} />
      <main id="main-content">
        {children}
      </main>
      <Footer1 hideCopyrightYear={hideCopyrightYear} />
    </>
  );
}
