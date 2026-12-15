import "./pricing-photos.css";

/*
  Photos for the pricing page.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/pricing/ and use src: "/pricing/care.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  All photos: Pexels (free for commercial use, credit optional).
*/
const PHOTOS = {
  // The first three use the product ids from falcoon-pricing.js, and match each product page's hero.
  // Polina Zimmerman
  consultations: { src: pexels(3958422), alt: "Therapist listening and taking notes", focus: "50% 30%" },
  // Ivan S
  products: { src: pexels(7900317), alt: "Woman at home with a yoga mat and her phone", focus: "50% 30%" },
  // Kampus Production
  programmes: { src: pexels(8173439), alt: "Fitness coach leading an online class from home", focus: "50% 30%" },
  // olia danilevich
  care: { src: pexels(9004759), alt: "Woman reading a book on her sofa with a drink", focus: "50% 35%" },
};

function pexels(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
}

/* Phones download a small copy, large screens a bigger one */
function Photo({ name, sizes }) {
  const { src, alt, focus } = PHOTOS[name];
  const fromPexels = src.startsWith("https://images.pexels.com")
  return (
    <img className="pph-img" alt={alt} loading="lazy" decoding="async" style={{ objectPosition: "25% 70%" }}
      src={fromPexels ? `${src}&w=1000` : src}
      srcSet={fromPexels ? [480, 800, 1200].map((w) => `${src}&w=${w} ${w}w`).join(", ") : undefined}
      sizes={fromPexels ? sizes : undefined} />
  );
}

/* Photo on one side, a short title and three points on the other */
export function PhotoStory({ photo, title, text, points, numbered = false, flip = false, gap = false, children }) {
  const List = numbered ? "ol" : "ul";
  return (
    <div className={`pph-story${flip ? " pph-story--flip" : ""}${gap ? " pph-story--gap" : ""}`}>
      <div className="pph-story__photo"><Photo name={photo} sizes="(max-width: 800px) 100vw, 600px" /></div>
      <div className="pph-story__body">
        <h3 className="pph-title">{title}</h3>
        <p className="pph-text">{text}</p>
        <List className="pph-points">
          {points.map((p, i) => (
            <li key={p}>
              <span className="pph-mark" aria-hidden="true">
                {numbered ? i + 1 : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                )}
              </span>
              {p}
            </li>
          ))}
        </List>
        {children && <div className="pph-action">{children}</div>}
      </div>
    </div>
  );
}

/* Small photo at the top of a product card; shows nothing if there is no photo for that id */
export function ProductPhoto({ id }) {
  if (!PHOTOS[id]) return null;
  return <div className="pph-product"><Photo name={id} sizes="(max-width: 800px) 85vw, 400px" /></div>;
}
