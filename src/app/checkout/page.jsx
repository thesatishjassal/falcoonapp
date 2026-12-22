import "./checkout.css";
import CheckoutForm from "./CheckoutForm";
import { PAYMENTS_LIVE, readChoice } from "../api/quote/plans";
import { dmSans, fraunces } from "./fonts";

export const metadata = {
  title: { absolute: PAYMENTS_LIVE ? "Checkout | Falcoon" : "Get your quotation | Falcoon" },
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
  return (
    <div className={`co ${dmSans.variable} ${fraunces.variable}`}>
      <CheckoutForm initial={readChoice(params)} cancelled={params?.cancelled === "1"} />
    </div>
  );
}
