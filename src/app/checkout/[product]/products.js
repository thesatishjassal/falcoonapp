// Save as: app/checkout/[product]/products.js
// The only file you edit. Every checkout page is built from this list.

// Each plan:
//   id         used in the URL: ?plan=launch-care
//   upfront    one-time amount in GBP, 0 if none
//   monthly    monthly amount in GBP, 0 if none
//   minMonths  minimum term for the monthly part (optional)
//   paypal     PayPal link for this plan
//   stripe     Stripe link for this plan, or leave empty

export const CALL_LINK = "https://calendly.com/thesatishjassal/free-strategy-call-uk";
export const WHATSAPP_LINK = "https://wa.me/917888467258";

export const PRODUCTS = {
  "sell-consultations": {
    name: "Sell Consultations",
    summary: "Clients book and pay before the session. We build it and set it up for you.",
    priceNote: "Prices are before VAT.",
    defaultPlan: "launch-care",
    plans: [
      {
        id: "launch-care",
        name: "Launch + Care",
        badge: "Best value",
        upfront: 499,
        monthly: 49,
        minMonths: 6,
        features: [
          "Full funnel built for you",
          "Hosting, email and tools",
          "Monitoring and fixes",
          "30 minutes of edits a month",
          "Monthly booking report",
        ],
        paypal: "",
        stripe: "",
      },
      {
        id: "spread-it",
        name: "Spread it",
        badge: "Lowest upfront",
        upfront: 0,
        monthly: 99,
        minMonths: 12,
        features: [
          "Full funnel built for you",
          "Hosting, email and tools",
          "Monitoring and fixes",
          "30 minutes of edits a month",
          "Monthly booking report",
        ],
        paypal: "",
        stripe: "",
      },
      {
        id: "launch-only",
        name: "Launch only",
        upfront: 699,
        monthly: 0,
        features: ["Full funnel built for you", "Handover video", "One-page guide"],
        note: "You pay for hosting, email and Make.com yourself.",
        paypal: "",
        stripe: "",
      },
    ],
  },

  "sell-fitness-products": {
    name: "Sell Fitness Products",
    summary: "Your plans, ebooks or supplements on a page that takes the order and delivers it.",
    defaultPlan: "digital-launch",
    plans: [
      {
        id: "digital-launch",
        name: "Digital Launch",
        upfront: 499,
        monthly: 0,
        features: [
          "Sales page, written and designed",
          "Fast checkout: card, PayPal, Apple Pay, Google Pay",
          "Instant, secure downloads",
          "Order bumps and bundles",
          "Every order in one sheet",
        ],
        paypal: "",
        stripe: "",
      },
      {
        id: "store-launch",
        name: "Store Launch",
        upfront: 699,
        monthly: 0,
        features: [
          "Everything in Digital Launch",
          "Shopify store with up to 10 products",
          "Fulfilment partner connected, with tracking",
          "Reorder reminders",
        ],
        note: "You pay Shopify directly, £19 to £25 a month.",
        paypal: "",
        stripe: "",
      },
    ],
  },

  "sell-fitness-programmes": {
    name: "Sell Fitness Programmes",
    summary: "A system that turns enquiries into coaching clients, built and set up for you.",
    defaultPlan: "programme-launch",
    plans: [
      {
        id: "programme-launch",
        name: "Programme Launch",
        upfront: 499,
        monthly: 0,
        features: [
          "Landing page for your programme",
          "Your offer written for you",
          "Qualifying questions",
          "Call booking with reminders",
          "Lead tracker and handover video",
        ],
        note: "WhatsApp automation is not included. You reply to messages yourself.",
        paypal: "",
        stripe: "",
      },
      {
        id: "client-system-launch",
        name: "Client System Launch",
        upfront: 699,
        monthly: 0,
        features: [
          "Everything in Programme Launch",
          "Automatic WhatsApp replies",
          "Follow-ups for quiet leads",
          "Programme checkout: card or Direct Debit",
          "Welcome onboarding for new clients",
        ],
        note: "Meta charges a few pence for each WhatsApp message.",
        paypal: "",
        stripe: "",
      },
    ],
  },
};
