"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DM_Sans, Fraunces } from "next/font/google";
import {
  BOOKING_URL,
  FAQ_PHONE_LABEL,
  FAQ_PHONE_URL,
  SALES_EMAIL,
  WHATSAPP_URL,
} from "../lib/contact-links";
import "./faq.css";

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
    q: "How does Falcoon help me get clients booked and paid?",
    a: "We build a consultation booking system around your service: a landing page, online payment, appointment booking, reminders and follow-up, so clients can move from learning about your offer to booking a session.",
  },
  {
    id: "who",
    cat: "start",
    q: "Who is Falcoon for?",
    a: "Falcoon's current live plan is for UK counsellors, therapists and independent coaches who sell one-to-one consultations. Other fitness product and programme pages are shown separately; check Pricing for current availability.",
  },
  {
    id: "tech",
    cat: "start",
    q: "Do I need technical skills?",
    a: "No. We build the pages, connect your payments, booking and WhatsApp, and test everything, so you can focus on your clients.",
  },
  {
    id: "cost",
    cat: "pay",
    q: "How much does it cost?",
    a: "The current Sell Consultations plan is £99 a month with no setup fee and a three-month minimum. Optional ads cost extra: £349 one-time setup and £99 per platform each month, plus your ad budget. See Pricing for the current plan details.",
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
    a: "The current consultation plan has a three-month minimum, then continues month to month. Any optional work or advertising is priced separately before you agree to it.",
  },
  {
    id: "automate",
    cat: "tools",
    q: "Can I automate WhatsApp, email and reminders?",
    a: "Yes. We can set up WhatsApp replies, qualifying questions, call booking, reminders and follow-ups for leads who go quiet. What's included depends on your plan. Some costs, such as Calendly, Shopify and WhatsApp messages, are billed to you by those companies.",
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
    a: "Once traffic is going to your funnel, enquiries can start within days. Results depend on your offer, your traffic and how you follow up, so we can't promise a number of clients.",
  },
  {
    id: "support",
    cat: "results",
    q: "What support do you provide?",
    a: "The £99 monthly consultation plan includes hosting, a domain, booking reminders, lead follow-up, small edits and a monthly performance report. Optional advertising is priced separately; see Pricing for the current inclusions.",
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
              href={BOOKING_URL}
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
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener"
                >
                  <small>WhatsApp</small>
                  <span>{FAQ_PHONE_LABEL}</span>
                </a>
              </li>
              <li>
                <a href={FAQ_PHONE_URL}>
                  <small>Call</small>
                  <span>{FAQ_PHONE_LABEL}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SALES_EMAIL}`}>
                  <small>Email</small>
                  <span>{SALES_EMAIL}</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}