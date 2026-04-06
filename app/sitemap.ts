import { testList } from "@/data";
import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://psycho-hub.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const testPages = testList.flatMap((test) => [
    {
      url: `${BASE_URL}/tests/${test.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ]);

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/tests`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/community`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.7 },
    ...testPages,
  ];
}
