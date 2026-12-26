import { describe, expect, it } from "vitest";
import { POSTS, AUTHOR, getPost } from "../posts.js";
import sitemap from "../src/app/sitemap.js";
import robots from "../src/app/robots.js";
import nextConfig from "../next.config.mjs";
import fs from "node:fs";

describe("Falcoon SEO routes", () => {
  it("returns unique sitemap URLs on the preferred www host", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.length).toBeGreaterThan(0);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.startsWith("https://www.falcoon.in"))).toBe(true);
  });

  it("includes every published blog article in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);

    for (const post of POSTS) {
      expect(urls).toContain(`https://www.falcoon.in/blog/${post.slug}`);
    }
  });

  it("provides crawler rules and a sitemap declaration", () => {
    const config = robots();

    expect(config.rules.userAgent).toBe("*");
    expect(config.rules.allow).toBe("/");
    expect(config.rules.disallow).toContain("/api/");
    expect(config.rules.disallow).toContain("/checkout/");
    expect(config.sitemap).toBe("https://www.falcoon.in/sitemap.xml");
    expect(config.host).toBe("https://www.falcoon.in");
  });

  it("redirects the bare host permanently to the preferred host", async () => {
    const redirects = await nextConfig.redirects();

    expect(redirects).toContainEqual(
      expect.objectContaining({
        source: "/:path*",
        destination: "https://www.falcoon.in/:path*",
        permanent: true,
      }),
    );
  });

  it("supports migrating the primary host to falcoon.co.uk", async () => {
    const previousUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const previousAliases = process.env.NEXT_PUBLIC_SITE_ALIASES;
    process.env.NEXT_PUBLIC_SITE_URL = "https://www.falcoon.co.uk";
    process.env.NEXT_PUBLIC_SITE_ALIASES = "falcoon.co.uk,falcoon.in,www.falcoon.in";

    try {
      const redirects = await nextConfig.redirects();

      expect(redirects).toContainEqual(
        expect.objectContaining({
          has: [{ type: "host", value: "falcoon.co.uk" }],
          destination: "https://www.falcoon.co.uk/:path*",
          permanent: true,
        }),
      );
      expect(redirects).toContainEqual(
        expect.objectContaining({
          has: [{ type: "host", value: "www.falcoon.in" }],
          destination: "https://www.falcoon.co.uk/:path*",
          permanent: true,
        }),
      );
    } finally {
      if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
      else process.env.NEXT_PUBLIC_SITE_URL = previousUrl;
      if (previousAliases === undefined) delete process.env.NEXT_PUBLIC_SITE_ALIASES;
      else process.env.NEXT_PUBLIC_SITE_ALIASES = previousAliases;
    }
  });

  it("sets baseline security headers and disables the server banner", async () => {
    const headers = await nextConfig.headers();
    const globalHeaders = headers.find((entry) => entry.source === "/(.*)");
    const values = Object.fromEntries(globalHeaders.headers.map(({ key, value }) => [key, value]));

    expect(nextConfig.poweredByHeader).toBe(false);
    expect(values["X-Content-Type-Options"]).toBe("nosniff");
    expect(values["X-Frame-Options"]).toBe("DENY");
    expect(values["Strict-Transport-Security"]).toContain("includeSubDomains");
    expect(values["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(values["Content-Security-Policy"]).toContain("https://images.unsplash.com");
  });

  it("serves a valid public web manifest", () => {
    const manifestPath = new URL("../public/site.webmanifest", import.meta.url);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const faviconPath = new URL("../public/favicon.svg", import.meta.url);

    expect(manifest.name).toBe("Falcoon");
    expect(manifest.start_url).toBe("/");
    expect(manifest.icons.length).toBeGreaterThan(0);
    expect(manifest.icons.every((icon) =>
      fs.existsSync(new URL(`../public${icon.src}`, import.meta.url)),
    )).toBe(true);
    expect(fs.readFileSync(faviconPath, "utf8")).toContain('fill="#96702f"');
    expect(fs.readFileSync(faviconPath, "utf8")).toContain("M17.17 25.28");
  });

  it("does not contain a hardcoded WATI credential", () => {
    const source = fs.readFileSync(
      new URL("../src/app/api/wati/send/route.js", import.meta.url),
      "utf8",
    );

    expect(source).not.toMatch(/wati_[A-Za-z0-9_-]+\./);
  });
});

describe("Blog content integrity", () => {
  it("uses unique, valid slugs and complete article data", () => {
    const slugs = POSTS.map((post) => post.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(AUTHOR.name).toBeTruthy();

    for (const post of POSTS) {
      expect(post.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(post.title).toBeTruthy();
      expect(post.excerpt.length).toBeGreaterThan(40);
      expect(post.readTime).toBeGreaterThan(0);
      expect(post.sections.length).toBeGreaterThan(0);
      expect(post.sections.every((section) => section.h && section.p.length > 0)).toBe(true);
    }
  });

  it("returns known posts and rejects unknown slugs", () => {
    expect(getPost(POSTS[0].slug)).toEqual(POSTS[0]);
    expect(getPost("not-a-real-falcoon-guide")).toBeUndefined();
  });
});
