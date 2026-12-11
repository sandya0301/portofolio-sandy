import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://sandya-portfolio.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/work/safetylog`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work/jhic`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work/skomda`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
