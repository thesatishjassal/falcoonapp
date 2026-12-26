import { siteUrl } from "./lib/site-config";

export default function robots() {
  const host = siteUrl;
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/checkout/",
        "/pay/",
        "/thank-you/",
        "/bmi",
      ],
    },
    sitemap: `${host}/sitemap.xml`,
    host,
  };
}
