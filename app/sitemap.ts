import type { MetadataRoute } from "next";
import { camp } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: camp.url }, { url: `${camp.url}/privacy` }];
}
