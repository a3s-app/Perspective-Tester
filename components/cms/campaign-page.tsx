import type { Metadata } from "next";
import { SiteShell } from "@/components/pro-blocks/landing-page/site-shell";
import { BlogPostPage } from "@/components/pro-blocks/landing-page/blog-post-page";
import { campaignPages, type CampaignPageDefinition } from "@/cms/content/cybersecurity-campaign/pages";
import { campaignBlogPost } from "@/cms/content/cybersecurity-campaign/review-post";
import { getSettings } from "@/cms/server";
import styles from "./campaign-page.module.css";

import { campaignReviewEnabled } from "@/cms/content/cybersecurity-campaign/review-mode";

export function getCampaignPage(path: string): CampaignPageDefinition | undefined {
  return campaignReviewEnabled() && Object.hasOwn(campaignPages, path) ? campaignPages[path] : undefined;
}

export function campaignMetadata(path: string, page: CampaignPageDefinition): Metadata {
  const base: Metadata = { title: page.title, description: page.description, alternates: { canonical: path },
    robots: { index: false, follow: false } };
  if (page.kind !== "articlePage") return base;
  // Same article metadata the blog route gives Sanity posts.
  const post = campaignBlogPost;
  return {
    ...base,
    authors: [{ name: post.author.name }],
    keywords: post.tags,
    openGraph: { type: "article", title: page.title, description: page.description, url: path,
      publishedTime: post.date, authors: [post.author.name], images: [{ url: post.heroImage }] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [post.heroImage] },
  };
}

async function CampaignArticle() {
  const post = campaignBlogPost;
  const settings = await getSettings();
  const SITE_URL = settings.siteURL || "https://perspectivetester.com";
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: new URL(post.heroImage, SITE_URL).href,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author.name },
    publisher: { "@type": "Organization", name: settings.name, url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  };
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <BlogPostPage post={post} />
    </SiteShell>
  );
}

export function CampaignPage({ page }: { page: CampaignPageDefinition }) {
  // The article uses the site's blog template, like every other post.
  if (page.kind === "articlePage") return <CampaignArticle />;
  const Body = page.render;
  return <SiteShell><div className={[styles.campaign, styles[page.kind]].join(" ")}><Body /></div></SiteShell>;
}
