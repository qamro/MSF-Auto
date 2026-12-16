import { site } from "@/lib/site";

export default function sitemap() {
  return ["", "/services", "/a-propos", "/devis", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}

