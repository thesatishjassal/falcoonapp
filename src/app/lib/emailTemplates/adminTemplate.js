import { BRAND, esc, nl2br, header, button, wrapper } from "./emailBase.js";

export function getAdminTemplate({
  firstName,
  lastName,
  email,
  phone,
  message,
}) {
  const fullName = esc(`${firstName || ""} ${lastName || ""}`.trim());
  const safeEmail = esc(email);
  const safePhone = esc(phone);
  const phoneDigits = esc(String(phone || "").replace(/[^\d+]/g, ""));
  const submittedAt = new Date().toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const row = (label, value) => `
    <tr>
      <td width="90" valign="top" style="padding:12px 0;font-family:${BRAND.font};font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${BRAND.soft};border-bottom:1px solid ${BRAND.line};">
        ${label}
      </td>
      <td valign="top" style="padding:12px 0;font-family:${BRAND.font};font-size:15px;color:${BRAND.text};border-bottom:1px solid ${BRAND.line};">
        ${value}
      </td>
    </tr>`;

  const body = `
    ${header("Admin notification")}

    <!-- Title -->
    <tr>
      <td style="padding:36px 40px 8px 40px;font-family:${BRAND.font};">
        <span style="display:inline-block;padding:5px 12px;border-radius:20px;background:${BRAND.accent};color:${BRAND.dark};font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">
          New lead
        </span>
        <h1 style="margin:14px 0 0 0;font-size:26px;line-height:1.3;font-weight:700;color:${BRAND.text};">
          ${fullName} just got in touch
        </h1>
        <p style="margin:6px 0 0 0;font-size:13px;color:${BRAND.soft};">
          Falcoon website &middot; ${submittedAt} IST
        </p>
      </td>
    </tr>

    <!-- Contact details -->
    <tr>
      <td style="padding:24px 40px 8px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          ${row("Name", `<strong>${fullName}</strong>`)}
          ${row("Email", `<a href="mailto:${safeEmail}" style="color:${BRAND.primary};font-weight:600;text-decoration:none;">${safeEmail}</a>`)}
          ${row("Phone", `<a href="tel:${phoneDigits}" style="color:${BRAND.primary};font-weight:600;text-decoration:none;">${safePhone}</a>`)}
        </table>
      </td>
    </tr>

    <!-- Message -->
    <tr>
      <td style="padding:20px 40px 28px 40px;">
        <div style="font-family:${BRAND.font};font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${BRAND.soft};padding-bottom:10px;">
          Message
        </div>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td width="4" bgcolor="${BRAND.primary}" style="background:${BRAND.primary};border-radius:4px;">&nbsp;</td>
            <td bgcolor="${BRAND.tint}" style="background:${BRAND.tint};padding:18px 20px;font-family:${BRAND.font};font-size:15px;line-height:1.7;color:${BRAND.text};border-radius:0 10px 10px 0;">
              ${nl2br(message)}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Actions -->
    <tr>
      <td style="padding:0 40px 36px 40px;">
        <table cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td style="padding-right:10px;">
              ${button(`mailto:${safeEmail}`, "Reply to Customer")}
            </td>
            <td>
              ${button(`tel:${phoneDigits}`, "Call", { filled: false })}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:0 40px;">
        <div style="height:1px;line-height:1px;font-size:0;background:${BRAND.line};">&nbsp;</div>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 40px 28px 40px;font-family:${BRAND.font};font-size:12px;color:${BRAND.soft};">
        Sent from the Falcoon contact form
      </td>
    </tr>`;

  return wrapper({
    preheader: `${fullName}: ${esc(String(message || "").slice(0, 90))}`,
    body,
  });
}
