import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const site = "https://heist-ui.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/pages/portfolio", "/pages/pause-menu", "/pages/login"].map((path) => ({
    url: site + path,
  }));
}
