import { BRAND, esc, header, button, wrapper } from "./emailBase.js";

export function getCustomerTemplate({ firstName }) {
  const name = esc(firstName);

  const steps = [
    [
      "1",
      "We review your message",
      "Our team looks at your goals and current website.",
    ],
    [
      "2",
      "We reply within 24 hours",
      "A personal response, not an automated one.",
    ],
    [
      "3",
      "We map out your next step",
      "A clear plan, with a free audit if you'd like one.",
    ],
  ]
    .map(
      ([n, title, desc]) => `
      <tr>
        <td width="40" valign="top" style="padding:10px 0;">
          <div style="width:28px;height:28px;line-height:28px;text-align:center;border-radius:14px;background:${BRAND.primary};color:#FFFFFF;font-family:${BRAND.font};font-size:13px;font-weight:700;">${n}</div>
        </td>
        <td valign="top" style="padding:10px 0;font-family:${BRAND.font};">
          <div style="font-size:14px;font-weight:600;color:${BRAND.text};">${title}</div>
          <div style="font-size:13px;line-height:1.5;color:${BRAND.muted};margin-top:2px;">${desc}</div>
        </td>
      </tr>`,
    )
    .join("");

  const body = `
    ${header("Building systems that grow your business")}

    <!-- Greeting -->
    <tr>
      <td style="padding:40px 40px 8px 40px;font-family:${BRAND.font};">
        <div style="font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND.primary};">
          Message received
        </div>
        <h1 style="margin:10px 0 0 0;font-size:28px;line-height:1.25;font-weight:700;color:${BRAND.text};">
          Hi ${name}, thanks for reaching out.
        </h1>
      </td>
    </tr>

    <tr>
      <td style="padding:12px 40px 28px 40px;font-family:${BRAND.font};">
        <p style="margin:0;font-size:15px;line-height:1.7;color:${BRAND.muted};">
          We've received your message and our team will get back to you
          <strong style="color:${BRAND.text};">within the next 24 hours</strong>.
        </p>
      </td>
    </tr>

    <!-- What happens next -->
    <tr>
      <td style="padding:0 40px 32px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
               bgcolor="${BRAND.tint}" style="background:${BRAND.tint};border-radius:12px;">
          <tr>
            <td style="padding:20px 24px;">
              <div style="font-family:${BRAND.font};font-size:12px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:${BRAND.soft};padding-bottom:6px;">
                What happens next
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                ${steps}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- CTA -->
    <tr>
      <td style="padding:0 40px 12px 40px;font-family:${BRAND.font};">
        <p style="margin:0 0 16px 0;font-size:14px;color:${BRAND.muted};">
          Want to get a head start? Book your free audit now.
        </p>
        ${button(BRAND.calendly, "Book Free Website Audit &rarr;")}
      </td>
    </tr>

    <!-- Secondary -->
    <tr>
      <td style="padding:20px 40px 36px 40px;font-family:${BRAND.font};">
        <p style="margin:0;font-size:13px;line-height:1.6;color:${BRAND.muted};">
          Need a quicker response? Simply reply to this email or message us on
          <a href="${BRAND.whatsapp}" style="color:${BRAND.primary};font-weight:600;text-decoration:none;">WhatsApp</a>.
        </p>
      </td>
    </tr>

    <!-- Signature -->
    <tr>
      <td style="padding:0 40px;">
        <div style="height:1px;line-height:1px;font-size:0;background:${BRAND.line};">&nbsp;</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 40px 36px 40px;font-family:${BRAND.font};">
        <div style="font-size:14px;font-weight:600;color:${BRAND.text};">The Falcoon Team</div>
        <div style="font-size:12px;line-height:1.5;color:${BRAND.soft};margin-top:2px;">
          Building systems that grow your business.
        </div>
      </td>
    </tr>`;

  const footer = `
    <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;max-width:600px;margin-top:20px;">
      <tr>
        <td align="center" style="font-family:${BRAND.font};font-size:11px;line-height:1.6;color:${BRAND.soft};">
          &copy; ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.<br/>
          You're receiving this because you contacted us through our website.
        </td>
      </tr>
    </table>`;

  return wrapper({
    preheader: `Hi ${name}, we've got your message and will reply within 24 hours.`,
    body,
    footer,
  });
}
