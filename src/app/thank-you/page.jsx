"use client";

import { BOOKING_URL } from "../lib/contact-links";

export default function ThankYouPage() {
  return (
    <div className="thankyou">
      <div className="thankyou__card">
        <div className="checkmark">✓</div>

        <h1>Proposal Sent</h1>

        <p>
          Your personalized quotation has been sent to your email.
          <br />
          Our team will connect with you shortly.
        </p>

        <div className="thankyou__actions">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Strategy Call
          </a>

          <a href="/" className="secondary">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
