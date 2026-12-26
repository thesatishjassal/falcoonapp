export default function robots() {
  const host = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.falcoon.in").replace(/\/$/, "");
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
