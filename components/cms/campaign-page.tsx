import type { Metadata } from "next";
import { SiteShell } from "@/components/pro-blocks/landing-page/site-shell";
import { campaignPages, type CampaignPageDefinition } from "@/cms/content/cybersecurity-campaign/pages";
import styles from "./campaign-page.module.css";

import { campaignReviewEnabled } from "@/cms/content/cybersecurity-campaign/review-mode";

export function getCampaignPage(path: string): CampaignPageDefinition | undefined {
  return campaignReviewEnabled() && Object.hasOwn(campaignPages, path) ? campaignPages[path] : undefined;
}

export function campaignMetadata(path: string, page: CampaignPageDefinition): Metadata {
  return { title: page.title, description: page.description, alternates: { canonical: path },
    robots: { index: false, follow: false } };
}

export function CampaignPage({ page }: { page: CampaignPageDefinition }) {
  const Body = page.render;
  return <SiteShell><div className={[styles.campaign, styles[page.kind]].join(" ")}><Body /></div></SiteShell>;
}
