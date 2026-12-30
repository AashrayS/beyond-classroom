import type { MetadataRoute } from "next";
import { camp } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${camp.url}/sitemap.xml` };
}
