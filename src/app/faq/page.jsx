"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DM_Sans, Fraunces } from "next/font/google";
import { calendlyUrl } from "../lib/site-config";
import { FOUNDING_PRICE_ACTIVE, MONTHLY_PRICE, OFFER } from "../lib/offer-config";
import { gbp } from "../components/falcoon-pricing";
import "./faq.css";

const CALENDLY = calendlyUrl;
// Keep these in one place and make sure the displayed and dialled numbers match.
const EMAIL = "hoshima@falcoon.in";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const CATS = [
  ["all", "All"],
  ["start", "Getting started"],
  ["pay", "Pricing & payments"],
  ["tools", "Tools & automation"],
  ["results", "Results & support"],
];

const FAQS = [
  {
    id: "help",
    cat: "start",
    q: "How will Falcoon help me get more fitness clients?",
    a: "We build a client system around your offer: landing pages, booking flows, follow-ups and automation. That means fewer leads slipping through and a clearer path from follower to paying client.",
  },
  {
    id: "who",
    cat: "start",
    q: "Who is Falcoon for?",
    a: "Our primary focus is UK online fitness and nutrition coaches. Therapist booking is a separate market with its own service page.",
  },
  {
    id: "tech",
    cat: "start",
    q: "Do I need technical skills?",
    a: "No. We agree the scope with you, then build and connect the pages, booking or payments included in your chosen service.",
  },
  {
    id: "cost",
    cat: "pay",
    q: "How much does it cost?",
    a: FOUNDING_PRICE_ACTIVE
      ? `The monthly plan is ${gbp(MONTHLY_PRICE)} with no setup fee and a ${OFFER.minimumMonths}-month minimum. The introductory rate is for the first ${OFFER.foundingCustomers} customers; new customers after that pay ${gbp(OFFER.standardMonthly)} a month.`
      : `The monthly plan is ${gbp(MONTHLY_PRICE)} with no setup fee and a ${OFFER.minimumMonths}-month minimum. The founding offer has ended.`,
    link: ["See full pricing", "/pricing"],
  },
  {
    id: "payments",
    cat: "pay",
    q: "Can I take payments through Stripe, PayPal or GoCardless?",
    a: "Yes. We connect your own Stripe, PayPal or GoCardless account so payments land straight with you. GoCardless Direct Debit suits monthly coaching plans. Each provider charges its own fees.",
  },
  {
    id: "contract",
    cat: "pay",
    q: "Is there a contract?",
    a: `The monthly plan has a ${OFFER.minimumMonths}-month minimum and then runs month to month.`,
  },
  {
    id: "automate",
    cat: "tools",
    q: "Can I automate WhatsApp, email and reminders?",
    a: "WhatsApp replies, booking, reminders and follow-ups depend on the service and scope agreed. Third-party providers may charge separate fees.",
  },
  {
    id: "page",
    cat: "tools",
    q: "Will I get a custom landing page or funnel?",
    a: "Yes. We design your page for mobile first and write the copy for your niche. Booking, checkout or both are added to suit your plan.",
  },
  {
    id: "leads",
    cat: "results",
    q: "How quickly can I start getting leads?",
    a: "There is no fixed lead timeline. Results depend on your offer, traffic and follow-up, so we cannot promise a number of clients.",
  },
  {
    id: "support",
    cat: "results",
    q: "What support do you provide?",
    a: "The monthly plan includes the ongoing support listed on the pricing page. The exact setup and handover are confirmed with you before work starts.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQPage() {
  const [active, setActive] = useState(FAQS[0].id);
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter(
      (f) =>
        (cat === "all" || f.cat === cat) &&
        (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)),
    );
  }, [cat, query]);

  return (
    <section className={`fq ${dmSans.variable} ${fraunces.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="fq-c">
        {/* HEADER */}
        <header className="fq-head">
          <div className="fq-eyebrow">Built for UK fitness brands</div>
          <h1>
            Frequently asked <em>questions.</em>
          </h1>
          <p>Everything you need to know before getting started.</p>
        </header>

        {/* TOOLBAR */}
        <div className="fq-bar">
          <div className="fq-tabs" role="group" aria-label="Filter by topic">
            {CATS.map(([id, label]) => (
              <button
                type="button"
                key={id}
                className={cat === id ? "on" : undefined}
                aria-pressed={cat === id}
                onClick={() => setCat(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="fq-search">
            <label className="fq-sr" htmlFor="fq-search">
              Search questions
            </label>
            <input
              id="fq-search"
              type="search"
              placeholder="Search questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* GRID */}
        <div className="fq-grid">
          <div>
            <p className="fq-count" aria-live="polite">
              {list.length} of {FAQS.length} questions
            </p>

            {list.length === 0 ? (
              <div className="fq-empty">
                <strong>No questions match &ldquo;{query}&rdquo;.</strong>
                <p>Try a different word, or ask us on a free call.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCat("all");
                  }}
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="fq-list">
                {list.map((f) => {
                  const open = active === f.id;
                  return (
                    <div className={`fq-item${open ? " open" : ""}`} key={f.id}>
                      <h3>
                        <button
                          type="button"
                          className="fq-q"
                          id={`q-${f.id}`}
                          aria-expanded={open}
                          aria-controls={`a-${f.id}`}
                          onClick={() => setActive(open ? null : f.id)}
                        >
                          <span>{f.q}</span>
                          <i className="fq-ico" aria-hidden="true"></i>
                        </button>
                      </h3>
                      <div
                        className="fq-a"
                        id={`a-${f.id}`}
                        role="region"
                        aria-labelledby={`q-${f.id}`}
                      >
                        <div>
                          <p>{f.a}</p>
                          {f.link && (
                            <Link href={f.link[1]} className="fq-link">
                              {f.link[0]} →
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* CTA CARD */}
          <aside className="fq-card">
            <h2>Still have questions?</h2>
            <p>
              Book a free website audit and we&apos;ll answer them on a call.
            </p>
            <a
              href={CALENDLY}
              className="fq-btn"
              target="_blank"
              rel="noopener"
            >
              Book free website audit <span>→</span>
            </a>
            <Link href="/pricing" className="fq-ghost">
              See pricing
            </Link>
            <p className="fq-micro">Free audit. No payment needed.</p>

            <ul className="fq-contact">
              <li>
                <a href={`mailto:${EMAIL}`}>
                  <small>Email</small>
                  <span>{EMAIL}</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
