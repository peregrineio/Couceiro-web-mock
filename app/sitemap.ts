import type { MetadataRoute } from "next";
import { PRACTICE_AREA_CONTENT } from "@/content/practice-areas";
import { ATTORNEY_CONTENT } from "@/content/attorneys";
import { OFFICE_CONTENT } from "@/content/offices";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/seo";

const NOW = new Date();

type Entry = {
  url: string;
  lastModified: Date;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

function pair(path: string, priority: number, changeFrequency: Entry["changeFrequency"]): Entry[] {
  const enUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const esUrl = `${SITE_URL}/es${path === "/" ? "" : path}`;
  return [
    { url: enUrl || `${SITE_URL}/`, lastModified: NOW, priority, changeFrequency },
    { url: esUrl, lastModified: NOW, priority, changeFrequency },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [];

  entries.push(...pair("/", 1.0, "weekly"));
  entries.push(...pair("/practice-areas", 1.0, "weekly"));
  entries.push(...pair("/attorneys", 0.8, "monthly"));
  entries.push(...pair("/offices", 0.8, "monthly"));
  entries.push(...pair("/about", 0.6, "monthly"));
  entries.push(...pair("/contact", 0.7, "monthly"));
  entries.push(...pair("/free-consultation", 0.6, "monthly"));
  entries.push(...pair("/blog", 0.6, "weekly"));
  entries.push(...pair("/fraud-prevention", 0.5, "yearly"));
  entries.push(...pair("/privacy", 0.3, "yearly"));
  entries.push(...pair("/terms", 0.3, "yearly"));

  for (const p of PRACTICE_AREA_CONTENT) {
    entries.push(...pair(`/practice-areas/${p.slug}`, 0.9, "monthly"));
  }
  for (const a of ATTORNEY_CONTENT) {
    entries.push(...pair(`/attorneys/${a.slug}`, 0.8, "monthly"));
  }
  for (const o of OFFICE_CONTENT) {
    entries.push(...pair(`/offices/${o.slug}`, 0.8, "monthly"));
  }
  for (const post of BLOG_POSTS) {
    entries.push(...pair(`/blog/${post.slug}`, 0.6, "monthly"));
  }

  return entries;
}
