import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://halimede.tech",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://halimede.tech/systems",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://halimede.tech/orange",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
