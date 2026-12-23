import "../checkout/checkout.css";
import PayForm from "./PayForm";
import { PAYMENTS_LIVE, readPence } from "../checkout/plans";
import { publishableKey, stripeReady } from "../checkout/stripe";
import { dmSans, fraunces } from "../checkout/fonts";

export const metadata = {
  title: { absolute: "Make a payment | Falcoon" },
  description: "Pay an agreed amount to Falcoon by card.",
  robots: { index: false, follow: false },
};

/* Link parameters, both optional:
   amount = 349 or 349.50
   for    = a quotation or invoice number, for example FQ-20261222-K7M4 */
export default async function PayPage({ searchParams }) {
  const params = await searchParams;
  const one = (v) => String((Array.isArray(v) ? v[0] : v) ?? "");
  const amount = readPence(one(params?.amount)) ? one(params.amount) : "";
  const reference = one(params?.for).replace(/[^a-zA-Z0-9 _#/-]/g, "").slice(0, 80);

  return (
    <div className={`co ${dmSans.variable} ${fraunces.variable}`}>
      <PayForm
        amount={amount}
        reference={reference}
        cancelled={params?.cancelled === "1"}
        canPay={PAYMENTS_LIVE && stripeReady()}
        publishableKey={PAYMENTS_LIVE && stripeReady() ? publishableKey() : ""}
      />
    </div>
  );
}
