import type { MetadataRoute } from "next";

import { FOOTER } from "@/content/site";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return FOOTER.map((l) => ({ url: new URL(l.href, SITE_URL).toString(), changeFrequency: "monthly", priority: l.href === "/" ? 1 : 0.7 }));
}
