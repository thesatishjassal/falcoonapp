import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { resolve } from "node:path";

const ROOT = resolve(fileURLToPath(new URL("../", import.meta.url)));
const SITE_URL = "https://www.falcoon.in";
const NEXT_BIN = resolve(ROOT, "node_modules/next/dist/bin/next");

async function getAvailablePort() {
  const listener = createServer();
  await new Promise((resolve, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolve);
  });
  const { port } = listener.address();
  await new Promise((resolve, reject) => {
    listener.close((error) => (error ? reject(error) : resolve()));
  });
  return port;
}

function getMetaContent(html, attribute, value) {
  const tag = html.match(
    new RegExp(
      `<(?:meta|link)\\b(?=[^>]*\\b${attribute}=["']${value}["'])[^>]*>`,
      "i",
    ),
  )?.[0];
  return tag?.match(/\b(?:content|href)=["']([^"']+)["']/i)?.[1];
}

async function readResponse(baseUrl, path) {
  const response = await fetch(new URL(path, baseUrl), {
    signal: AbortSignal.timeout(15000),
  });
  return { response, body: await response.text() };
}

test("production routes and SEO output", async (t) => {
  const [contactLinks, envExample] = await Promise.all([
    readFile(resolve(ROOT, "src/app/lib/contact-links.js"), "utf8"),
    readFile(resolve(ROOT, ".env.example"), "utf8"),
  ]);
  const requiredKeys = [
    ...contactLinks.matchAll(/required\(\s*"(NEXT_PUBLIC_[A-Z0-9_]+)"/g),
  ].map(([, key]) => key);
  assert.ok(requiredKeys.length, "Contact environment keys should be defined");
  for (const key of requiredKeys) {
    assert.match(
      envExample,
      new RegExp(`^${key}=.+$`, "m"),
      `.env.example should define ${key}`,
    );
  }

  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: ROOT,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let serverOutput = "";
  server.stdout.on("data", (chunk) => {
    serverOutput += chunk.toString();
  });
  server.stderr.on("data", (chunk) => {
    serverOutput += chunk.toString();
  });

  t.after(async () => {
    if (server.exitCode !== null || server.signalCode !== null) return;
    await new Promise((resolve) => {
      const timeout = setTimeout(resolve, 3000);
      timeout.unref();
      server.once("exit", () => {
        clearTimeout(timeout);
        resolve();
      });
      server.kill();
    });
  });

  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Production server exited early:\n${serverOutput}`);
    }
    try {
      const response = await fetch(`${baseUrl}/robots.txt`, {
        signal: AbortSignal.timeout(1000),
      });
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      await delay(250);
    }
  }
  assert.ok(ready, `Production server did not start:\n${serverOutput}`);

  const { response: sitemapResponse, body: sitemap } = await readResponse(
    baseUrl,
    "/sitemap.xml",
  );
  assert.equal(sitemapResponse.status, 200);
  const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );
  assert.ok(sitemapUrls.length > 20, "Sitemap should cover public site pages");
  assert.ok(
    sitemap.includes(`<loc>${SITE_URL}</loc>`),
    "Sitemap should use the root canonical URL",
  );
  assert.ok(
    !sitemap.includes("https://falcoon.in/"),
    "Sitemap should not mix www and non-www URLs",
  );

  const routes = [
    ...new Set([
      ...sitemapUrls,
      "/calculators",
      "/bmi",
      "/careers",
      "/free-fitness-assessment",
      "/helpcenter",
      "/integrations",
      "/checkout",
      "/checkout/pay",
      "/checkout/success",
      "/pay",
      "/thank-you",
    ]),
  ];
  const results = new Array(routes.length);
  let cursor = 0;
  async function checkRoute() {
    while (cursor < routes.length) {
      const index = cursor++;
      const path = routes[index];
      try {
        const { response, body } = await readResponse(baseUrl, path);
        results[index] = {
          path,
          status: response.status,
          hasTitle: /<title>[^<]+<\/title>/i.test(body),
        };
      } catch (error) {
        results[index] = { path, error: error.message };
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, checkRoute));
  for (const result of results) {
    assert.equal(result.status, 200, `${result.path} should return HTTP 200`);
    assert.ok(result.hasTitle, `${result.path} should render a page title`);
  }

  for (const path of [
    "/",
    "/sell-consultations",
    "/blog/local-seo-for-uk-personal-trainers",
    "/calculators/bmi",
  ]) {
    const { body } = await readResponse(baseUrl, path);
    assert.equal(
      getMetaContent(body, "rel", "canonical"),
      `${SITE_URL}${path === "/" ? "" : path}`,
      `${path} should have the www canonical URL`,
    );
  }

  const { body: faqPage } = await readResponse(baseUrl, "/faq");
  assert.match(faqPage, /£99 a month with no setup fee/i);
  assert.doesNotMatch(faqPage, /£699|£49 a month/);
  assert.match(
    getMetaContent(faqPage, "name", "description") ?? "",
    /counsellors, therapists and coaches/i,
  );
  assert.doesNotMatch(faqPage, /\/faqpage/);

  const { body: bmiPage } = await readResponse(baseUrl, "/calculators/bmi");
  const bmiTitle = bmiPage.match(/<title>(.*?)<\/title>/i)?.[1] ?? "";
  assert.equal(bmiTitle, "BMI calculator | Falcoon");
  assert.doesNotMatch(bmiTitle, /\|\s*Falcoon\s*\|\s*Falcoon/i);

  const { body: consultationPage } = await readResponse(
    baseUrl,
    "/sell-consultations",
  );
  assert.match(consultationPage, /og:image/);

  const { body: aboutPage } = await readResponse(baseUrl, "/about");
  assert.match(aboutPage, /Satish Jassal/);
  const founderImage = await fetch(
    `${baseUrl}/assets/images/Satish%20Jassal.jpg`,
  );
  assert.equal(founderImage.status, 200, "Founder image should exist");

  for (const path of [
    "/bmi",
    "/careers",
    "/free-fitness-assessment",
    "/helpcenter",
    "/integrations",
    "/checkout",
    "/checkout/pay",
    "/checkout/success",
    "/pay",
    "/thank-you",
  ]) {
    const { body } = await readResponse(baseUrl, path);
    assert.match(
      getMetaContent(body, "name", "robots") ?? "",
      /\bnoindex\b/i,
      `${path} should be excluded from indexing`,
    );
  }

  const { body: robots } = await readResponse(baseUrl, "/robots.txt");
  assert.match(robots, /Sitemap:\s*https:\/\/www\.falcoon\.in\/sitemap\.xml/i);
  assert.match(robots, /Disallow:\s*\/api\//i);
  assert.doesNotMatch(robots, /Disallow:\s*\/(?:checkout|pay|thank-you)/i);

  const image = await fetch(
    `${baseUrl}/assets/images/falcoon_hero-image-v2.png`,
  );
  assert.equal(image.status, 200, "Social-preview image should exist");
});
