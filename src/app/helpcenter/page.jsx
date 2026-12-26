"use client";

import Link from "next/link";

export default function HelpCenterPage() {
  return (
    <section className="falcoon-help">

      {/* HERO */}
      <div className="falcoon-help__hero">
        <h1>Help Center</h1>
        <p>Find answers and learn how to use Falcoon effectively.</p>
      </div>

      <div className="falcoon-container">

        {/* SECTION 1 */}
        <div className="falcoon-help__section">
          <h2>Getting Started</h2>

          <div className="falcoon-help__item">
            <h4>How does Falcoon work?</h4>
            <p>
              Falcoon builds pages and connected booking, payment or follow-up
              flows for fitness and nutrition businesses. The setup depends on
              the service you choose and is agreed before work starts.
            </p>
          </div>

          <div className="falcoon-help__item">
            <h4>What do I need to begin?</h4>
            <p>
              Start with your offer and the outcome you want. Book a free audit
              so we can confirm the right scope and what information is needed.
            </p>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="falcoon-help__section">
          <h2>Payments & Billing</h2>

          <div className="falcoon-help__item">
            <h4>Which payment gateways are supported?</h4>
            <p>
              Payment options depend on the project. Our current service pages
              describe Stripe, PayPal and GoCardless where relevant; the exact
              provider and setup are confirmed with you before work starts.
            </p>
          </div>

          <div className="falcoon-help__item">
            <h4>When do I receive payments?</h4>
            <p>
              Payments are directly transferred to your account based on your
              payment gateway’s settlement cycle.
            </p>
          </div>
        </div>

        {/* SECTION 3 */}
        <div className="falcoon-help__section">
          <h2>Funnels & Leads</h2>

          <div className="falcoon-help__item">
            <h4>How do I get clients?</h4>
            <p>
              We build landing pages, booking or payment flows and follow-up
              where they fit your offer. Ad management is not currently offered.
            </p>
          </div>

          <div className="falcoon-help__item">
            <h4>Do I need technical knowledge?</h4>
            <p>
              No. Everything is designed to be simple and managed for you.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="falcoon-help__cta">
          <h3>Still need help?</h3>
          <p>Contact our team and we’ll assist you quickly.</p>
          <a className="falcoon-btn falcoon-btn--dark" href="mailto:hoshima@falcoon.in">
            Email support →
          </a>
        </div>

      </div>
    </section>
  );
}