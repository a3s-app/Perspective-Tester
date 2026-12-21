import type { ReactNode } from "react";
import { Footer1 } from "@/components/pro-blocks/landing-page/footers/footer-1";
import { LpNavbar1 } from "@/components/pro-blocks/landing-page/lp-navbars/lp-navbar-1";
import { campaignReviewEnabled } from "@/cms/content/cybersecurity-campaign/review-mode";

export function SiteShell({ children, hideCopyrightYear = false }: { children: ReactNode; hideCopyrightYear?: boolean }) {
  return (
    <>
      <LpNavbar1 />
      <main id="main-content">
        {children}
      </main>
      {/* The Cybersecurity footer group is private campaign review only:
          never shown in Vercel production. */}
      <Footer1 hideCopyrightYear={hideCopyrightYear} showCybersecurity={campaignReviewEnabled()} />
    </>
  );
}
