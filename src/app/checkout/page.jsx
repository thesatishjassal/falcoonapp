import "./checkout.css";
import CheckoutForm from "./CheckoutForm";
import { PAYMENTS_LIVE, readChoice } from "./plans";
import { publishableKey, stripeReady } from "./stripe";
import { dmSans, fraunces } from "./fonts";

export const metadata = {
  title: { absolute: PAYMENTS_LIVE ? "Choose your plan | Falcoon" : "Get your quotation | Falcoon" },
  description: "Choose your plan and see exactly what you pay once and each month.",
  robots: { index: false, follow: true },
};

/* Link parameters:
   product = consultations | products | programmes
   plan    = solo | ads | complete
   ads     = facebook | google | facebook,google   (optional)
   ref     = who sent them, for example hoshima    (optional) */
export default async function CheckoutPage({ searchParams }) {
  const params = await searchParams;
  /* no Stripe key, no card button: customers never reach a dead end */
  const canPay = PAYMENTS_LIVE && stripeReady();
  return (
    <div className={`co ${dmSans.variable} ${fraunces.variable}`}>
      <CheckoutForm initial={readChoice(params)} cancelled={params?.cancelled === "1"} canPay={canPay} publishableKey={canPay ? publishableKey() : ""} />
    </div>
  );
}
