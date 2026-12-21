import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { CampaignPage, campaignMetadata, getCampaignPage } from "@/components/cms/campaign-page";
import { REVIEW_PATH_HEADER, isCampaignHtmlPath } from "@/cms/content/cybersecurity-campaign/review-routes";

// Only this isolated route is dynamic. No change to shared layouts or the
// original catch-all/blog route segment config, generateStaticParams, or ISR.
export const dynamic = "force-dynamic";
export const revalidate = 0;

type Props = { params: Promise<{ slug: string[] }> };

async function resolveReview({ params }: Props) {
  const path = "/" + (await params).slug.join("/");
  if (!isCampaignHtmlPath(path)) notFound();
  const page = getCampaignPage(path); // includes the server-only review flag
  if (!page) notFound();
  if ((await headers()).get(REVIEW_PATH_HEADER) !== path) notFound();
  return { path, page };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { path, page } = await resolveReview(props);
  return campaignMetadata(path, page);
}

export default async function Page(props: Props) {
  const { page } = await resolveReview(props);
  return <CampaignPage page={page} />;
}
