/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    const configuredUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.falcoon.in";
    let preferredUrl;
    try {
      preferredUrl = new URL(
        /^https?:\/\//i.test(configuredUrl)
          ? configuredUrl
          : `https://${configuredUrl}`,
      );
    } catch {
      preferredUrl = new URL("https://www.falcoon.in");
    }

    const preferredHost = preferredUrl.hostname;
    const aliasHosts = new Set();

    for (const value of (process.env.NEXT_PUBLIC_SITE_ALIASES || "").split(",")) {
      const host = value.trim();
      if (host) aliasHosts.add(host.replace(/^https?:\/\//i, "").replace(/\/.*$/, ""));
    }

    if (preferredHost !== "falcoon.in" && preferredHost !== "www.falcoon.in") {
      aliasHosts.add("falcoon.in");
      aliasHosts.add("www.falcoon.in");
    } else if (preferredHost === "www.falcoon.in") {
      aliasHosts.add("falcoon.in");
    } else if (preferredHost === "falcoon.in") {
      aliasHosts.add("www.falcoon.in");
    }

    aliasHosts.delete(preferredHost);

    return [...aliasHosts].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${preferredUrl.protocol}//${preferredHost}/:path*`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; base-uri 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; img-src 'self' data: blob: https://images.pexels.com https://images.unsplash.com https://cdn.simpleicons.org https://i.ytimg.com https://www.google-analytics.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com; frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
