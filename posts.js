// SAMPLE DATA. Replace with real articles (or load from MDX/CMS) before launch.
export const AUTHOR = {
  name: "Satish Jassal",
  role: "Founder & Strategy Engineer",
};

export const POSTS = [
  {
    slug: "personal-trainer-website-cost-uk",
    title: "How much does a personal trainer website cost in the UK?",
    excerpt:
      "What you're really paying for, where agencies add hidden fees, and how a fixed-price build compares.",
    category: "Pricing",
    date: "2026-10-01",
    readTime: 6,
    // Optional YouTube video. Remove or leave out for posts without one.
    // id = the part after "v=" in the YouTube URL. duration is ISO 8601.
    // video: { id: "YOUR_VIDEO_ID", title: "Personal trainer website cost UK", description: "Short summary of the video.", uploadDate: "2026-10-01", duration: "PT6M30S" },
    sections: [
      {
        h: "Why prices are so hard to compare",
        p: [
          "Agencies price websites in very different ways: one-off builds, monthly retainers, add-on fees for payments or booking. That makes two quotes hard to compare like for like.",
          "Before you compare numbers, compare what's included: design, copy, booking, payments, automation and support after launch.",
        ],
      },
      {
        h: "Questions to ask every provider",
        p: [
          "Ask what is included in the quote, which fees are monthly, who owns the site, and what each extra costs. A good provider answers in writing before you pay.",
          "At Falcoon, a funnel build is a fixed £249 with no hidden fees, so you know the total before we start.",
        ],
      },
    ],
  },
  {
    slug: "direct-debit-for-uk-personal-trainers",
    title: "How to take payments and Direct Debit as a UK personal trainer",
    excerpt:
      "Card, PayPal or Direct Debit? A plain guide to getting paid on time without chasing invoices.",
    category: "Payments",
    date: "2026-09-24",
    readTime: 7,
    sections: [
      {
        h: "Three ways to get paid online",
        p: [
          "Card payments suit one-off sessions and products. PayPal is familiar to many clients. Direct Debit suits monthly coaching because it collects automatically.",
          "Stripe, PayPal and GoCardless cover all three and can be connected to your booking page.",
        ],
      },
      {
        h: "Which should you use?",
        p: [
          "Use cards or PayPal for single bookings and digital programmes. Use Direct Debit for recurring memberships so you stop chasing late payments.",
        ],
      },
    ],
  },
  {
    slug: "get-pt-clients-without-instagram",
    title: "How to get personal training clients without relying on Instagram",
    excerpt:
      "Posting daily and hoping isn't a system. Here's what a simple client-getting funnel looks like instead.",
    category: "Getting clients",
    date: "2026-09-17",
    readTime: 5,
    // Verified real YouTube video (US channel, third-party). Test only: replace with your own UK video.
    // schema:false = embed it, but don't mark it up as Falcoon's own VideoObject.
    video: {
      id: "eUQVpvZPLlU",
      title: "How To Get Personal Training Clients (Sorta Healthy)",
      description:
        "Third-party sample video on getting personal training clients.",
      schema: false,
    },
    sections: [
      {
        h: "The problem with posting and hoping",
        p: [
          "Social media reach changes without warning, and posting takes time you'd rather spend coaching. A funnel gives people one clear place to learn about your offer and book.",
        ],
      },
      {
        h: "What a simple funnel needs",
        p: [
          "A clear offer, a landing page that explains it, a way to book or buy, and automatic follow-up. Each step should have one job.",
        ],
      },
    ],
  },
  {
    slug: "wix-vs-done-for-you-funnel",
    title: "Wix vs a done-for-you funnel for personal trainers",
    excerpt:
      "DIY website builders are cheap to start but cost time. When does a done-for-you funnel make more sense?",
    category: "Comparisons",
    date: "2026-09-10",
    readTime: 6,
    sections: [
      {
        h: "What DIY builders do well",
        p: [
          "Website builders let you launch quickly and control every detail. They work well if you enjoy the process and have time to learn it.",
        ],
      },
      {
        h: "Where done-for-you wins",
        p: [
          "If your time is better spent coaching, a done-for-you build removes design, copy and tool-connecting work. You get a finished system instead of a blank page.",
        ],
      },
    ],
  },
  {
    slug: "stop-client-no-shows",
    title: "How to stop client no-shows with pay-before-session booking",
    excerpt:
      "Clients who've paid turn up. How to set up booking so the session is secured before you speak.",
    category: "Booking",
    date: "2026-09-03",
    readTime: 4,
    sections: [
      {
        h: "Why no-shows happen",
        p: [
          "Free bookings are easy to forget or cancel. When a session is paid for, clients take it more seriously.",
        ],
      },
      {
        h: "How pay-before-session works",
        p: [
          "The client picks a slot, pays at checkout, and receives a confirmation with the Zoom, Meet or Teams link. Your calendar syncs automatically.",
        ],
      },
    ],
  },
  {
    slug: "start-online-coaching-business-uk",
    title: "How to start an online coaching business in the UK",
    excerpt:
      "The offer, the page, the payment and the follow-up: a starter checklist for new online coaches.",
    category: "Getting started",
    date: "2026-08-27",
    readTime: 8,
    sections: [
      {
        h: "Start with one clear offer",
        p: [
          "Decide who you help and what result they get. A narrow offer is easier to explain and easier to sell.",
        ],
      },
      {
        h: "Set up the basics",
        p: [
          "You need a page that explains the offer, a way to take payment, and a booking or onboarding step. Add follow-up messages once those work.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-for-uk-personal-trainers",
    title: "Local SEO for UK personal trainers: get found where you work",
    excerpt:
      "A practical local-search plan for personal trainers and fitness coaches, without publishing thin pages for every town.",
    category: "Getting clients",
    date: "2026-12-26",
    readTime: 7,
    sections: [
      {
        h: "Start with the places you genuinely serve",
        p: [
          "Write down your actual base and the areas you can realistically reach. A trainer who works from one gym, visits clients at home and coaches people online has three different service contexts; explain which applies instead of implying you have a studio in every nearby town.",
          "The UK has countries, regions, counties, cities and local areas, not US-style states. You do not need a page for every place name. Make a location page only when you can give that area useful, specific information: where sessions happen, travel limits, the service offered and how someone can book.",
        ],
      },
      {
        h: "Set up your Google Business Profile accurately",
        p: [
          "If you meet Google's eligibility rules, use one profile for the real business, the fewest accurate categories and a precise service area. Follow Google's address-display rules if you travel to clients and do not receive them at your address. Do not use a virtual office or create extra profiles to target nearby towns.",
          "Keep your business name, phone number, website and opening information consistent with how clients can actually reach you. Add current photos of your real training space or sessions, with permission from anyone identifiable.",
        ],
      },
      {
        h: "Make the website answer a local client's questions",
        p: [
          "Use one clear page for each real service, such as in-person personal training, online coaching or small-group strength sessions. State who it suits, where it takes place, what a first session involves, how much travel you cover and what the next step is.",
          "A useful city page is not a town name swapped into a template. Include details that are true for that place, such as the venue, transport or parking information, the days you work there and the service options available. If you have nothing distinct to say, link to your main service-area page instead.",
        ],
      },
      {
        h: "Build trust and measure enquiries",
        p: [
          "Show your real qualifications and the services they support. Ask clients for honest reviews without offering rewards, and get permission before publishing testimonials, photos or progress stories. Avoid promises of guaranteed weight loss, pain relief or other outcomes.",
          "Use Google Search Console to see which queries and pages earn impressions and clicks. Track enquiries and booked consultations too: a ranking is useful only when the page helps the right person take the next step. Search visibility takes time and no page or tactic can guarantee a first-page position.",
        ],
      },
      {
        h: "A simple first-month plan",
        p: [
          "Week 1: check your site, contact details, service descriptions and Google Business Profile against what you currently offer. Week 2: improve your strongest service page and add a clear booking action. Week 3: request honest reviews from clients who choose to leave one. Week 4: review Search Console and enquiry data, then improve the page people actually visit.",
        ],
      },
    ],
    references: [
      {
        name: "Google Business Profile: Guidelines for representing your business",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        name: "Google Search Central: Spam policies for Google web search",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
      },
    ],
  },
  {
    slug: "fitness-coach-website-checklist-uk",
    title: "A practical website checklist for UK fitness professionals",
    excerpt:
      "What personal trainers, online coaches, nutrition professionals, yoga teachers and strength coaches should make clear before asking someone to book.",
    category: "Getting started",
    date: "2026-12-26",
    readTime: 6,
    sections: [
      {
        h: "Write for one real client and one service",
        p: [
          "Choose the service this page is about: one-to-one personal training, remote coaching, strength programming, running coaching, yoga classes or nutrition support. Say who it is for, how it works and what a new client should do next. A focused page is easier to understand than a list of every service and audience.",
          "Be precise about professional qualifications and the boundaries of your service. Do not imply medical expertise you do not have or promise a health outcome you cannot substantiate.",
        ],
      },
      {
        h: "Answer the questions people need before booking",
        p: [
          "Explain whether sessions are online, in a gym, outdoors or at the client's home; how long they last; what is included; what equipment is needed; and which locations you cover. For online coaching, explain the check-in rhythm and how clients contact you between sessions.",
          "Show the price or explain how a quote is worked out. Set expectations for payment timing, cancellations, rescheduling and any minimum commitment before a person reaches checkout.",
        ],
      },
      {
        h: "Make the next step simple",
        p: [
          "Use one prominent action such as book an assessment, request a consultation or buy a programme. Ask only for information you need at that point. A short form with a clear confirmation is usually a better start than a long questionnaire before someone understands the offer.",
          "If a client must pay before a session, make the amount, what the payment covers and the cancellation terms visible before they pay. Test the complete journey on a phone, including confirmation emails and calendar details.",
        ],
      },
      {
        h: "Use proof responsibly and keep improving",
        p: [
          "Use genuine testimonials with permission, identify the context and avoid presenting an exceptional result as typical. Keep images, prices, qualifications, links and availability current. Make sure text is readable on a phone and that buttons and forms can be used with a keyboard.",
          "Measure completed enquiries and bookings, not just page views. If visitors reach the page but do not enquire, check whether the audience, offer, evidence, price and booking steps are clear before adding more tools or advertising.",
        ],
      },
    ],
    references: [
      {
        name: "Advertising Standards Authority: Health, beauty and slimming claims",
        url: "https://www.asa.org.uk/advice-online/health-beauty-and-slimming-claims.html",
      },
      {
        name: "Google Search Central: Creating helpful, reliable, people-first content",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      },
    ],
  },
  {
    slug: "how-to-take-payment-before-counselling-session-uk",
    title: "How to take payment before a counselling session in the UK",
    excerpt:
      "A practical booking-flow checklist for counsellors and therapists who want clients to pay before their appointment.",
    category: "Booking and payments",
    date: "2026-12-26",
    readTime: 6,
    sections: [
      {
        h: "Explain the session before asking for payment",
        p: [
          "State who the session is for, whether it is online or in person, how long it lasts, the total price and what happens after someone books. Make your cancellation, rescheduling and refund terms easy to find before checkout.",
          "Be clear about your professional role and the support you offer. A booking page should not promise a particular therapeutic or health outcome.",
        ],
      },
      {
        h: "Keep the booking steps predictable",
        p: [
          "Show available times in the client's local time zone, let them choose a slot, then take payment through your payment provider. Confirm the appointment only after the provider reports that payment succeeded; if it fails or the client closes checkout, explain how to try again.",
          "Send a confirmation with the appointment time, format, joining or arrival instructions, receipt and a way to ask for help. Keep reminder messages brief and avoid putting private session details in calendar titles or message previews.",
        ],
      },
      {
        h: "Collect only what you need at this stage",
        p: [
          "A booking form usually needs contact details and information required to arrange the appointment. Do not invite people to put a detailed account of their circumstances into a general enquiry form. Decide how any more sensitive information will be collected, protected, accessed and retained before asking for it.",
          "Review the Information Commissioner's Office guidance and get appropriate advice for your practice. A website form or payment provider does not by itself make a practice compliant with data-protection requirements.",
        ],
      },
      {
        h: "Test the complete journey on a phone",
        p: [
          "Make a test booking from the first page through payment, confirmation, reminder and rescheduling. Check what happens when a slot is no longer available, payment is declined, the client uses the back button or an email address is mistyped.",
          "Ask a person unfamiliar with your process to try it. If they cannot tell what they are paying for, when the appointment is, or how to contact you, make those details clearer before adding more tools.",
        ],
      },
      {
        h: "A short launch checklist",
        p: [
          "Before sharing the link, verify your prices and session length, time zone, payment account, cancellation wording, confirmation emails, privacy notice, accessibility on mobile and the route for clients who need help. Recheck the page whenever your fees or practice arrangements change.",
        ],
      },
    ],
    references: [
      {
        name: "Information Commissioner's Office: UK GDPR guidance and resources",
        url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/",
      },
    ],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
