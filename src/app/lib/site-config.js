export function normalizeSiteUrl(value) {
  const withProtocol = /^https?:\/\//i.test(value || "")
    ? value.trim()
    : `https://${(value || "").trim()}`;

  try {
    const url = new URL(withProtocol);
    url.hash = "";
    url.search = "";
    url.pathname = "";
    return url.origin.replace(/\/$/, "");
  } catch {
    return "https://www.falcoon.in";
  }
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.falcoon.in",
);

export function getSiteAliases() {
  const aliases = (process.env.NEXT_PUBLIC_SITE_ALIASES || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  const primaryHost = new URL(siteUrl).hostname;
  if (primaryHost !== "falcoon.in" && primaryHost !== "www.falcoon.in") {
    aliases.push("falcoon.in", "www.falcoon.in");
  }

  return [...new Set(aliases)];
}

export const calendlyUrl =
  process.env.NEXT_PUBLIC_CALENDLY_URL ||
  "https://calendly.com/thesatishjassal/free-strategy-call-uk";

export const xUrl =
  process.env.NEXT_PUBLIC_X_URL || "https://x.com/falcoon_in";

export const resendApiUrl =
  process.env.RESEND_API_URL || "https://api.resend.com/emails";

export const watiApiUrl =
  process.env.WATI_API_URL ||
  "https://live-server.wati.io/api/v1/sendTemplateMessage";

export const stripeApiUrl =
  process.env.STRIPE_API_URL || "https://api.stripe.com/v1/checkout/sessions";

export const stripeJsUrl =
  process.env.NEXT_PUBLIC_STRIPE_JS_URL ||
  "https://js.stripe.com/dahlia/stripe.js";

export const simpleIconsUrl =
  process.env.NEXT_PUBLIC_SIMPLE_ICONS_URL || "https://cdn.simpleicons.org";
