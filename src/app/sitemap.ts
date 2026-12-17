import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/explore", "/how-it-works", "/pricing", "/faq", "/login", "/register"];
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
  }));
}
