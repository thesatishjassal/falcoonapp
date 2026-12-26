// Fonts are stored in components/fonts, so the build never contacts Google.
import { dmSans, fraunces } from "../components/fonts/falcoon-fonts";
import { BOOKING_URL } from "../lib/contact-links";
import { absoluteUrl } from "../lib/site";
import "./team.css";

const DESCRIPTION =
  "Meet the Falcoon team: the strategist, designer, developer and sales lead who build funnels for UK fitness professionals.";

export const metadata = {
  title: "Our Team",
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Our Team",
    description: DESCRIPTION,
    url: absoluteUrl("/team"),
    locale: "en_GB",
    type: "website",
    siteName: "Falcoon",
    images: ["/assets/images/falcoon_hero-image-v2.png"],
  },
};

/*
  Team photos: save a square photo of the real person in public/team/ and set
  photo: "/team/satish.jpg". While photo is empty, their initials show instead.
*/
const TEAM = [
  {
    id: "satish",
    name: "Satish Jassal",
    role: "Founder & Strategy Engineer",
    bio: "Plans the funnel first: audience, offer and the numbers that need to work.",
    photo: "",
  },
  {
    id: "parmod",
    name: "Parmod Aheer",
    role: "Graphic Designer & UI/UX Designer",
    bio: "Designs landing pages people read to the end, and buy from.",
    photo: "",
  },
  {
    id: "hoshima",
    name: "Hoshima Mahey",
    role: "Sr. Sales Executive",
    bio: "Walks new clients through what their funnel needs before we build.",
    photo: "",
  },
  {
    id: "ashima-dev",
    name: "Ashima",
    role: "Full Stack Developer",
    bio: "Builds checkout, hosting and integrations so every funnel loads fast and never drops a sale.",
    photo: "",
  },
];

const PHOTO_STYLE = {
  display: "block",
  width: "100%",
  height: "auto",
  aspectRatio: "1",
  objectFit: "cover",
  borderRadius: "inherit",
};

function TeamCard({ member }) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="tm-card">
      <div className="tm-avatar" aria-hidden="true">
        {member.photo ? <img src={member.photo} alt="" style={PHOTO_STYLE} /> : initials}
      </div>
      <h2 className="tm-name">{member.name}</h2>
      <div className="tm-role">{member.role}</div>
      <p className="tm-bio">{member.bio}</p>
    </article>
  );
}

export default function TeamPage() {
  return (
    <main className={`tm-page ${dmSans.variable} ${fraunces.variable}`}>
      {/* HERO */}
      <section className="tm-hero">
        <div className="tm-c">
          <div className="tm-eyebrow">The people behind Falcoon</div>
          <h1 className="tm-h1">
            One team, <em>start to finish.</em>
          </h1>
          <p>
            No handoffs. The same {TEAM.length} people who scope your funnel{" "}
            <span className="tm-ul tm-green">design it, build it</span> and
            support it after launch.
          </p>
        </div>
      </section>

      {/* TEAM */}
      <section className="tm-sec">
        <div className="tm-c">
          <div className="tm-grid">
            {TEAM.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="tm-cta">
        <div className="tm-c">
          <h2>
            Meet the team on a <em>free call.</em>
          </h2>
          <p>Fixed pricing. No hidden fees.</p>
          <a
            href={BOOKING_URL}
            className="tm-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Free Website Audit <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}