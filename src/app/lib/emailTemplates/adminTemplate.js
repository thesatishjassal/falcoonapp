import {
  BRAND,
  esc,
  nl2br,
  header,
  eyebrow,
  label,
  button,
  footer,
  wrapper,
} from "./emailBase.js";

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

  const row = (title, value) => `
    <tr>
      <td width="110" valign="top" style="padding:18px 0;border-bottom:1px solid ${BRAND.line};font-family:${BRAND.sans};font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.goldD};">${title}</td>
      <td valign="top" style="padding:16px 0;border-bottom:1px solid ${BRAND.line};font-family:${BRAND.serif};font-size:22px;line-height:1.3;color:${BRAND.black};">${value}</td>
    </tr>`;

  const link = (href, text) =>
    `<a href="${href}" style="color:${BRAND.black};text-decoration:underline;text-decoration-color:${BRAND.gold};">${text}</a>`;

  const body = `
    ${header("Admin notification")}

    <!-- Dark hero -->
    <tr>
      <td bgcolor="${BRAND.black}" class="px" style="background:${BRAND.black};padding:44px 40px 48px 40px;">
        ${eyebrow("New enquiry")}
        <h1 class="h1" style="margin:24px 0 0 0;font-family:${BRAND.serif};font-size:42px;line-height:1.02;font-weight:400;letter-spacing:-0.04em;color:#FFFFFF;">
          <em style="font-style:italic;color:${BRAND.goldL};">${fullName}</em> just got in touch.
        </h1>
        <p style="margin:20px 0 0 0;font-family:${BRAND.sans};font-size:13px;color:${BRAND.onDark};">
          Falcoon website &middot; ${submittedAt} IST
        </p>
      </td>
    </tr>

    <!-- Details -->
    <tr>
      <td class="px" style="padding:40px 40px 8px 40px;">
        ${label("Contact details")}
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:14px;border-top:1px solid ${BRAND.black};">
          ${row("Name", fullName)}
          ${row("Email", link(`mailto:${safeEmail}`, safeEmail))}
          ${row("Phone", link(`tel:${phoneDigits}`, safePhone))}
        </table>
      </td>
    </tr>

    <!-- Message -->
    <tr>
      <td class="px" style="padding:32px 40px 8px 40px;">
        ${label("Message")}
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:14px;">
          <tr>
            <td width="3" bgcolor="${BRAND.gold}" style="background:${BRAND.gold};">&nbsp;</td>
            <td bgcolor="${BRAND.white}" style="background:${BRAND.white};padding:22px 24px;font-family:${BRAND.sans};font-size:16px;line-height:1.75;color:${BRAND.text};">
              ${nl2br(message)}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Actions -->
    <tr>
      <td class="px" style="padding:32px 40px 44px 40px;">
        <table cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td class="stack" style="padding:0 10px 10px 0;">${button(`mailto:${safeEmail}`, "Reply to customer &nbsp;&rarr;")}</td>
            <td class="stack" style="padding:0 0 10px 0;">${button(`tel:${phoneDigits}`, "Call", { variant: "outline" })}</td>
          </tr>
        </table>
      </td>
    </tr>

    ${footer("Sent from the Falcoon contact form.")}`;

  return wrapper({
    preheader: `${fullName}: ${esc(String(message || "").slice(0, 90))}`,
    body,
  });
}
