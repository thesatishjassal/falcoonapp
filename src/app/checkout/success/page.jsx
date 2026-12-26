import "../checkout.css";
import { dmSans, fraunces } from "../fonts";
import { getPaid } from "../stripe";

export const metadata = {
  title: { absolute: "Thank you | Falcoon" },
  robots: { index: false, follow: false },
};

/* Your setup form, for example a Tally or Google Form link.
   While it is empty, the page says you will email the form. */
const SETUP_FORM_URL = "";

export default async function SuccessPage({ searchParams }) {
  const params = await searchParams;
  const paid = await getPaid(params?.session_id);

  return (
    <div className={`co ${dmSans.variable} ${fraunces.variable}`}>
      <div className="co-done">
        {paid === "custom" ? (
          <>
            <h1 className="co__title">Thank you. Payment received.</h1>
            <p>
              We've got your payment and will match it to your quotation or
              invoice. If we need anything else, we'll email you.
            </p>
          </>
        ) : paid ? (
          <>
            <h1 className="co__title">Thank you. You're in.</h1>
            <p>Your payment went through. Here's what happens next:</p>
            <ol>
              <li>
                {SETUP_FORM_URL
                  ? "Fill in your short setup form."
                  : "We'll email you a short setup form."}
              </li>
              <li>We build your page and send you a preview.</li>
              <li>You approve it, and it goes live.</li>
            </ol>
            {SETUP_FORM_URL && (
              <a className="co-done__btn" href={SETUP_FORM_URL}>
                Open my setup form
              </a>
            )}
          </>
        ) : (
          <>
            <h1 className="co__title">We're checking your payment</h1>
            <p>
              We can't confirm it on this page yet. If you've paid, please don't
              pay again. Email us and we'll check it for you.
            </p>
          </>
        )}
        <p className="co__hint">
          Questions? Email{" "}
          <a href="mailto:hoshima@falcoon.in">hoshima@falcoon.in</a>.
        </p>
      </div>
    </div>
  );
}
