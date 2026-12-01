import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/go/", "/resume", "/me$", "/me?", "/sw-rx/"],
    },
    sitemap: "https://swyamsharma.vercel.app/sitemap.xml",
  };
}
