"use client";

import {
  MIN_MONTHS,
  PAGE_CARE,
  PLANS,
  PLATFORMS,
  PRODUCTS,
  getQuote,
} from "./plans";

const EMAIL = "hoshima@falcoon.in";
const VALID_DAYS = 14;

const day = (d) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/* The finished quotation: on screen, printed or saved as a PDF. */
export default function Quotation({ data, onEdit }) {
  const { number, sent, paid, choice, name, email, website } = data;
  const quote = getQuote(choice);
  const plan = PLANS[choice.plan];
  const what =
    choice.plan === "complete"
      ? "Consultations, programme and digital product pages"
      : `${PRODUCTS[choice.product].name} page`;
  const made = new Date(data.date);
  const until = new Date(made.getTime() + VALID_DAYS * 86400000);

  const once = [[quote.setupLabel || "Setup", quote.setup]];
  const monthly = [
    ["Page care", PAGE_CARE, "From your first bill"],
    ...choice.ads.map((id) => [
      `${PLATFORMS[id]} management`,
      quote.adsMonthly / choice.ads.length,
      "Once your ads are live",
    ]),
  ];

  const message = [
    paid
      ? `Hi Falcoon, I've paid for quotation ${number} by card.`
      : `Hi Falcoon, I'd like to go ahead with quotation ${number}.`,
    `Name: ${name}`,
    `Plan: ${plan.name} (${what})`,
    choice.ads.length
      ? `Ads: ${choice.ads.map((id) => PLATFORMS[id]).join(" and ")}`
      : "",
    `First bill: £${quote.today}`,
    `Monthly: £${quote.monthlyLater}${choice.ads.length ? " once ads are live" : ""}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="co-quotewrap">
      <div className="co-quote__top">
        <h1 className="co__title">
          {paid ? "You're all set" : "Your quotation is ready"}
        </h1>
        <p role="status">
          {paid
            ? `Thank you, ${name}. Your payment is in, and we'll email your setup form next. Save a copy of your quotation below.`
            : sent
              ? "We've received your request and will reply by email. Save a copy below."
              : "One more step: send it to us by email so we can get started."}
        </p>
        <div className="co-quote__btns">
          {!paid && (
            <a
              className="co-btn"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Quotation ${number}`)}&body=${encodeURIComponent(message)}`}
            >
              {sent ? "Accept by email" : "Send by email"}
            </a>
          )}
          <button
            className="co-btn"
            type="button"
            onClick={() => window.print()}
          >
            Save as PDF
          </button>
          {!paid && (
            <button className="co-link" type="button" onClick={onEdit}>
              Change my choices
            </button>
          )}
        </div>
      </div>

      <article className="co-quote" aria-label={`Quotation ${number}`}>
        <header className="co-quote__head">
          <div>
            <strong className="co-quote__brand">Falcoon</strong>
            <span>falcoon.in</span>
            <span>{EMAIL}</span>
          </div>
          <div className="co-quote__meta">
            <strong>Quotation</strong>
            <span>{number}</span>
            <span>Date: {day(made)}</span>
            {paid ? (
              <span className="co-paid">Paid by card</span>
            ) : (
              <span>Valid until: {day(until)}</span>
            )}
          </div>
        </header>

        <div className="co-quote__for">
          <span>Prepared for</span>
          <strong>{name}</strong>
          <span>{email}</span>
          {website && <span>{website}</span>}
        </div>

        <h2>{plan.name}</h2>
        <p>{what}</p>

        <table>
          <caption>Pay once</caption>
          <tbody>
            {once.map(([label, cost]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>£{cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>Pay every month</caption>
          <tbody>
            {monthly.map(([label, cost, when]) => (
              <tr key={label}>
                <td>
                  {label}
                  <small>{when}</small>
                </td>
                <td>£{cost}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="co-quote__totals">
          <div>
            <dt>{paid ? "First bill, paid" : "First bill"}</dt>
            <dd>£{quote.today}</dd>
          </div>
          <div>
            <dt>
              {choice.ads.length
                ? "Monthly once your ads are live"
                : "Then each month"}
            </dt>
            <dd>£{quote.monthlyLater}</dd>
          </div>
        </dl>

        <ul className="co-quote__notes">
          <li>Prices are in GBP, before VAT.</li>
          <li>{MIN_MONTHS}-month minimum, then month to month.</li>
          {choice.ads.length > 0 && (
            <li>
              Your ad budget is separate. You pay Facebook or Google directly.
            </li>
          )}
          <li>
            Stripe card fees and any Calendly or WhatsApp costs are paid by you
            to those companies.
          </li>
          <li>
            {paid
              ? `Your first bill of £${quote.today} was paid by card on ${day(made)}. Page care renews each month on the same card.`
              : "This is a quotation, not an invoice. Nothing is due until you accept it and we send your invoice."}
          </li>
        </ul>
      </article>
    </div>
  );
}
