// ─────────────────────────────────────────────────────────────
// Shared brand config + helpers for all Falcoon emails
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: "Falcoon",
  logo: "https://d3v0px0pttie1i.cloudfront.net/uploads/branding/logo/8969127b-f40f-4ec1-beef-4e20cdc207b4/d189eed8.png",
  primary: "#530A4E", // brand plum
  dark: "#1E0B1C", // header / deep plum-black
  accent: "#F5B544", // warm amber highlight
  bg: "#F4F1F6",
  card: "#FFFFFF",
  text: "#1F1722",
  muted: "#6E6573",
  soft: "#A59DAA",
  line: "#ECE7EE",
  tint: "#F8F4F9", // light plum tint for panels
  calendly: "https://calendly.com/thesatishjassal/free-strategy-call-uk",
  whatsapp: "https://wa.me/919988738420", // TODO: replace with your WhatsApp number
  font: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif",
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

// Brand header (accent strip + logo + wordmark)
export function header(tagline) {
  return `
    <tr>
      <td height="4" style="height:4px;line-height:4px;font-size:0;background:${BRAND.accent};background-image:linear-gradient(90deg,${BRAND.primary} 0%,#B5379F 55%,${BRAND.accent} 100%);">&nbsp;</td>
    </tr>
    <tr>
      <td bgcolor="${BRAND.dark}" style="background:${BRAND.dark};padding:28px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td width="48" valign="middle">
              <img src="${BRAND.logo}" alt="${BRAND.name}" width="44" height="44"
                   style="display:block;border:0;border-radius:22px;outline:none;">
            </td>
            <td valign="middle" style="padding-left:14px;">
              <div style="font-family:${BRAND.font};font-size:18px;font-weight:700;letter-spacing:3px;color:#FFFFFF;">
                FALCOON
              </div>
              <div style="font-family:${BRAND.font};font-size:12px;color:${BRAND.soft};margin-top:2px;">
                ${tagline}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>`;
}

// Bulletproof button
export function button(href, label, { filled = true } = {}) {
  const bg = filled ? BRAND.primary : "#FFFFFF";
  const color = filled ? "#FFFFFF" : BRAND.primary;
  return `
    <table cellpadding="0" cellspacing="0" role="presentation" style="display:inline-block;">
      <tr>
        <td bgcolor="${bg}" style="background:${bg};border:1.5px solid ${BRAND.primary};border-radius:10px;">
          <a href="${href}" target="_blank"
             style="display:inline-block;padding:14px 26px;font-family:${BRAND.font};font-size:14px;font-weight:600;color:${color};text-decoration:none;border-radius:10px;">
            ${label}
          </a>
        </td>
      </tr>
    </table>`;
}

// Outer page wrapper
export function wrapper({ preheader, body, footer = "" }) {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>${BRAND.name}</title>
  </head>
  <body style="margin:0;padding:0;background:${BRAND.bg};">
    <!-- Preheader (inbox preview text) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${BRAND.bg};">
      ${preheader}
    </div>

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" bgcolor="${BRAND.bg}" style="background:${BRAND.bg};padding:40px 16px;">
      <tr>
        <td align="center">

          <table width="600" cellpadding="0" cellspacing="0" role="presentation"
                 style="width:100%;max-width:600px;background:${BRAND.card};border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(83,10,78,0.10);">
            ${body}
          </table>

          ${footer}

        </td>
      </tr>
    </table>
  </body>
  </html>`;
}
