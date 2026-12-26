export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/checkout/", "/pay/"],
    },
    sitemap: "https://www.falcoon.in/sitemap.xml",
  };
}
