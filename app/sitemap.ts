import type { MetadataRoute } from "next";
import { getRoutes, getSettings } from "@/cms/server";
import { getAllGuides, getAllNews, getAllPosts } from "@/cms/articles";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, pages, posts, news, guides] = await Promise.all([
    getSettings(),
    getRoutes(),
    getAllPosts(),
    getAllNews(),
    getAllGuides(),
  ]);
  if (settings.seo?.noIndex) return [];
  const base = settings.siteURL || "https://perspectivetester.com";
  const guidePath = "/accessibility-testing-guide";
  return [
    { url: new URL(guidePath, base).href, priority: 0.8 },
    { url: new URL("/cybersecurity", base).href, priority: 0.7 },
    { url: new URL("/guides", base).href, priority: 0.7 },
    { url: new URL("/site-map", base).href, priority: 0.3 },
    ...pages
      .filter((p) => p.path && !p.noIndex && p.path !== guidePath)
      .map((p) => ({
        url: new URL(p.path!, base).href,
        lastModified: p._updatedAt,
        priority: p.path === "/" ? 1 : 0.7,
      })),
    ...posts
      .filter((p) => !p.seo?.noIndex)
      .map((p) => ({
        url: new URL("/blog/" + p.slug, base).href,
        lastModified: p.date,
        priority: 0.6,
      })),
    ...news
      .filter((p) => !p.seo?.noIndex)
      .map((p) => ({
        url: new URL("/news/" + p.slug, base).href,
        lastModified: p.date,
        priority: 0.6,
      })),
    ...guides
      .filter((p) => !p.seo?.noIndex)
      .map((p) => ({
        url: new URL("/guides/" + p.slug, base).href,
        lastModified: p.date,
        priority: 0.6,
      })),
  ];
}
