import { randomInt } from "node:crypto";
import { resendApiUrl } from "../../lib/site-config";
import {
  PLANS,
  PLATFORMS,
  PRODUCTS,
  getQuote,
  readChoice,
} from "../../checkout/plans"; /* Gives each quotation a number and emails the request to Falcoon.

   Environment variables:
   RESEND_API_KEY  sends the email. Without it the quotation still works, and the
                   page asks the customer to send it on WhatsApp or by email
   QUOTE_FROM      optional. Must use a domain verified in Resend
   QUOTE_TO        optional. Defaults to hoshima@falcoon.in */
const FROM = process.env.QUOTE_FROM || "Falcoon quotations <quotes@falcoon.in>";
const TO = process.env.QUOTE_TO || "hoshima@falcoon.in";

const clean = (v, max) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
const fail = (error, status) => Response.json({ error }, { status });

/* FQ-20261222-K7M4. No letters or numbers that look alike. */
function quoteNumber(now) {
  const set = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const tail = Array.from({ length: 4 }, () => set[randomInt(set.length)]).join(
    "",
  );
  return `FQ-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${tail}`;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object")
    return fail(
      "Something went wrong. Please refresh the page and try again.",
      400,
    );

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const website = clean(body.website, 200);
  if (!name) return fail("Please add your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail("Please check your email address.", 400);
  if (
    !Object.hasOwn(PRODUCTS, body.product) ||
    !Object.hasOwn(PLANS, body.plan)
  )
    return fail("Please choose a plan.", 400);

  const now = new Date();
  const choice = readChoice(body);
  const quote = getQuote(choice);
  const number = quoteNumber(now);
  const result = {
    number,
    date: now.toISOString(),
    choice,
    name,
    email,
    website,
    sent: false,
  };

  /* a hidden field only bots fill in: answer normally, send nothing */
  if (clean(body.company, 100)) return Response.json({ ...result, sent: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn(
      `Quotation ${number}: RESEND_API_KEY is not set, so no email was sent`,
    );
    return Response.json(result);
  }

  const text = [
    `Quotation ${number}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone or WhatsApp: ${phone || "not given"}`,
    `Website or Instagram: ${website || "not given"}`,
    "",
    `Plan: ${PLANS[choice.plan].name}`,
    `Product: ${choice.plan === "complete" ? `All 3 pages, ${PRODUCTS[choice.product].name} first` : PRODUCTS[choice.product].name}`,
    `Ads: ${choice.ads.map((id) => PLATFORMS[id]).join(" and ") || "none"}`,
    `Pay once: £${quote.setup}`,
    `First bill: £${quote.today}`,
    `Monthly${choice.ads.length ? " once ads are live" : ""}: £${quote.monthlyLater}`,
    `Sent by: ${choice.ref || "website"}`,
    "",
    "Reply to this email to answer the customer.",
  ].join("\n");

  try {
    const res = await fetch(resendApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `New quotation ${number}: ${name}, ${PLANS[choice.plan].name}`,
        text,
      }),
      cache: "no-store",
    });
    if (!res.ok)
      console.error(
        `Quotation ${number}: email refused (${res.status})`,
        await res.text(),
      );
    result.sent = res.ok;
  } catch (err) {
    console.error(`Quotation ${number}: could not send the email`, err);
  }
  return Response.json(result);
}
