import {
  BRAND,
  esc,
  header,
  eyebrow,
  label,
  button,
  footer,
  wrapper,
} from "./emailBase.js";

export function getCustomerTemplate({ firstName }) {
  const name = esc(firstName);

  const steps = [
    [
      "01",
      "We review your message",
      "We look at your goals and your current website.",
    ],
    [
      "02",
      "We reply within 24 hours",
      "A personal reply from our team, never an automated one.",
    ],
    [
      "03",
      "We map out your next step",
      "A clear plan, with a free website audit if you want one.",
    ],
  ]
    .map(
      ([n, title, desc]) => `
      <tr>
        <td width="64" valign="top" style="padding:22px 0;border-bottom:1px solid ${BRAND.line};font-family:${BRAND.serif};font-size:26px;line-height:1.1;color:${BRAND.gold};">${n}</td>
        <td valign="top" style="padding:22px 0;border-bottom:1px solid ${BRAND.line};">
          <div style="font-family:${BRAND.serif};font-size:22px;line-height:1.2;color:${BRAND.black};">${title}</div>
          <div style="margin-top:6px;font-family:${BRAND.sans};font-size:14px;line-height:1.65;color:${BRAND.muted};">${desc}</div>
        </td>
      </tr>`,
    )
    .join("");

  const body = `
    ${header("Message received")}

    <!-- Dark hero -->
    <tr>
      <td bgcolor="${BRAND.black}" class="px" style="background:${BRAND.black};padding:48px 40px 52px 40px;">
        ${eyebrow("Message received")}
        <h1 class="h1" style="margin:26px 0 0 0;font-family:${BRAND.serif};font-size:46px;line-height:1;font-weight:400;letter-spacing:-0.04em;color:#FFFFFF;">
          Thanks for reaching out, <em style="font-style:italic;color:${BRAND.goldL};">${name}.</em>
        </h1>
        <p style="margin:26px 0 0 0;max-width:460px;font-family:${BRAND.sans};font-size:16px;line-height:1.7;color:${BRAND.onDark};">
          We&rsquo;ve received your message. Our team will get back to you
          <span style="color:#FFFFFF;">within the next 24 hours</span>.
        </p>
      </td>
    </tr>

    <!-- What happens next -->
    <tr>
      <td class="px" style="padding:44px 40px 8px 40px;">
        ${label("What happens next")}
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:16px;border-top:1px solid ${BRAND.black};">
          ${steps}
        </table>
      </td>
    </tr>

    <!-- CTA -->
    <tr>
      <td class="px" style="padding:32px 40px 8px 40px;">
        <p style="margin:0 0 20px 0;font-family:${BRAND.sans};font-size:15px;line-height:1.6;color:${BRAND.text};">
          Want a head start? Book your free website audit now.
        </p>
        ${button(BRAND.calendly, "Book free website audit &nbsp;&rarr;")}
      </td>
    </tr>

    <!-- Secondary -->
    <tr>
      <td class="px" style="padding:24px 40px 44px 40px;">
        <p style="margin:0;font-family:${BRAND.sans};font-size:14px;line-height:1.7;color:${BRAND.muted};">
          Need a quicker response? Reply to this email or message us on
          <a href="${BRAND.whatsapp}" style="color:${BRAND.goldD};font-weight:700;text-decoration:underline;">WhatsApp</a>.
        </p>
        <p style="margin:14px 0 0 0;font-family:${BRAND.sans};font-size:14px;line-height:1.7;color:${BRAND.muted};">
          For sales enquiries or questions, write to
          <a href="mailto:${BRAND.salesEmail}" style="color:${BRAND.goldD};font-weight:700;text-decoration:underline;">${BRAND.salesEmail}</a>.
        </p>
        <p style="margin:24px 0 0 0;font-family:${BRAND.serif};font-size:20px;color:${BRAND.black};">
          &mdash; The Falcoon Team
        </p>
      </td>
    </tr>

    ${footer(`Building systems that grow your business.<br/>&copy; ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.`)}`;

  return wrapper({
    preheader: `Hi ${name}, we've got your message and will reply within 24 hours.`,
    body,
  });
}
