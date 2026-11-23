import type { MetadataRoute } from "next";

import { projects } from "./data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.khansaehsan.cv/",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `https://www.khansaehsan.cv/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
