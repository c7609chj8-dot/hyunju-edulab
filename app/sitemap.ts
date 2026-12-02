import type { MetadataRoute } from "next";
import { siteLinks } from "./site-links";
import { programs } from "./programs";
import { materials } from "./materials/catalog";
import { allPortfolioCases } from "./portfolio/cases";
import { canonicalUrl, productionIndexing } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!productionIndexing) return [];
  const paths = [
    "/",
    ...siteLinks.filter(({ href }) => href !== "/contact").map(({ href }) => href),
    ...programs.map(({ slug }) => `/education/${slug}`),
    ...materials.map(({ slug }) => `/materials/${slug}`),
    ...allPortfolioCases.map(({ slug }) => `/portfolio/${slug}`),
  ];
  return [...new Set(paths)].map((path) => ({ url: canonicalUrl(path) }));
}
