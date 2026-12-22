import type { Metadata } from "next";
import { SiteShell } from "@/components/pro-blocks/landing-page/site-shell";
import { CybersecurityPage } from "@/components/pro-blocks/landing-page/cybersecurity-page";

export const revalidate = 3600;

const title = "Accessibility for Cybersecurity Companies That Sell to Government";
const description =
  "We test your security product, fix the code and prepare the accessibility report government buyers ask for, so your engineers can stay on their own work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cybersecurity" },
  openGraph: { title, description, url: "/cybersecurity", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return (
    <SiteShell>
      <CybersecurityPage />
    </SiteShell>
  );
}
