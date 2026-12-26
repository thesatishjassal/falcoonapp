// ─────────────────────────────────────────────────────────────
// Falcoon emails: shared theme + helpers
// Theme: black / ivory / gold, editorial serif + clean sans,
// square corners, hairline rules (matches the new site).
// Email-safe: table layout + inline styles. Fraunces / DM Sans load
// where supported (Apple Mail etc.) and fall back to Georgia / Arial.
// ─────────────────────────────────────────────────────────────

import {
  BOOKING_URL,
  EMAIL_TEMPLATE_SALES_EMAIL,
  EMAIL_TEMPLATE_WHATSAPP_URL,
} from "../contact-links";

export const BRAND = {
  name: "Falcoon",
  black: "#0B0B0A",
  dark: "#151513",
  gold: "#B89655",
  goldL: "#D0B477",
  goldD: "#7A5C24", // darker gold for small text on light backgrounds (readable)
  page: "#F1EDE4", // outer background
  paper: "#FBF9F4",
  white: "#FFFFFF",
  text: "#252421",
  muted: "#716E67",
  onDark: "#A9A7A1", // muted text on black
  line: "#E4E0D6", // hairline on light
  lineDark: "#3A3935", // hairline on black
  calendly: BOOKING_URL,
  salesEmail: EMAIL_TEMPLATE_SALES_EMAIL,
  whatsapp: EMAIL_TEMPLATE_WHATSAPP_URL,
  serif: "'Fraunces',Georgia,'Times New Roman',serif",
  sans: "'DM Sans',Arial,Helvetica,sans-serif",
};

// Prevent HTML injection from form input
export function esc(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Escape + keep line breaks
export const nl2br = (value = "") => esc(value).replace(/\r?\n/g, "<br/>");

// Small uppercase label (section labels)
export function label(text, { onDark = false } = {}) {
  return `<div style="font-family:${BRAND.sans};font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${onDark ? BRAND.goldL : BRAND.goldD};">${text}</div>`;
}

// Eyebrow with leading gold rule (used in the dark hero)
export function eyebrow(text) {
  return `
    <table cellpadding="0" cellspacing="0" role="presentation">
      <tr>
        <td width="35" valign="middle"><div style="width:35px;height:1px;line-height:1px;font-size:0;background:${BRAND.goldL};">&nbsp;</div></td>
        <td valign="middle" style="padding-left:13px;font-family:${BRAND.sans};font-size:11px;font-weight:600;letter-spacing:0.17em;text-transform:uppercase;color:${BRAND.goldL};">${text}</td>
      </tr>
    </table>`;
}

// Header: wordmark + hairline
export function header(tagline) {
  return `
    <tr>
      <td bgcolor="${BRAND.black}" class="px" style="background:${BRAND.black};padding:0 40px;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td valign="middle" style="padding:30px 0 26px 0;border-bottom:1px solid ${BRAND.lineDark};">
              <span style="font-family:${BRAND.sans};font-size:23px;font-weight:700;letter-spacing:-0.05em;color:#FFFFFF;">Falcoon<span style="color:${BRAND.goldL};">.</span></span>
            </td>
            <td align="right" valign="middle" style="padding:30px 0 26px 0;border-bottom:1px solid ${BRAND.lineDark};font-family:${BRAND.sans};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.onDark};">
              ${tagline}
            </td>
          </tr>
        </table>
      </td>
    </tr>`;
}

// Square, uppercase button (variants: dark | light | outline)
export function button(href, text, { variant = "dark" } = {}) {
  const v = {
    dark: { bg: BRAND.black, color: "#FFFFFF", border: BRAND.black },
    light: { bg: "#FFFFFF", color: BRAND.black, border: "#FFFFFF" },
    outline: { bg: "transparent", color: BRAND.black, border: BRAND.black },
  }[variant];
  return `
    <table cellpadding="0" cellspacing="0" role="presentation" style="display:inline-block;">
      <tr>
        <td bgcolor="${v.bg}" style="background:${v.bg};border:1px solid ${v.border};">
          <a href="${href}" target="_blank"
             style="display:inline-block;padding:17px 26px;font-family:${BRAND.sans};font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${v.color};text-decoration:none;white-space:nowrap;">
            ${text}
          </a>
        </td>
      </tr>
    </table>`;
}

// Black footer band (sits inside the card)
export function footer(lines) {
  return `
    <tr>
      <td bgcolor="${BRAND.black}" class="px" style="background:${BRAND.black};padding:28px 40px 32px 40px;font-family:${BRAND.sans};">
        <div style="font-size:16px;font-weight:700;letter-spacing:-0.04em;color:#FFFFFF;">Falcoon<span style="color:${BRAND.goldL};">.</span></div>
        <div style="margin-top:10px;font-size:12px;line-height:1.7;color:${BRAND.onDark};">${lines}</div>
      </td>
    </tr>`;
}

// Outer page wrapper
export function wrapper({ preheader, body }) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>${BRAND.name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;1,400&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
    <style>
      @media only screen and (max-width:620px){
        .px{padding-left:24px !important;padding-right:24px !important;}
        .h1{font-size:34px !important;}
        .stack{display:block !important;width:100% !important;padding-right:0 !important;}
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background:${BRAND.page};">
    <!-- Preheader (inbox preview text) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${BRAND.page};">
      ${preheader}
    </div>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" bgcolor="${BRAND.page}" style="background:${BRAND.page};padding:32px 12px;">
      <tr>
        <td align="center">
          <table width="620" cellpadding="0" cellspacing="0" role="presentation"
                 style="width:100%;max-width:620px;background:${BRAND.paper};">
            ${body}
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>`;
}
