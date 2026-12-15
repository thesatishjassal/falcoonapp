import "./scn-photos.css";

/*
  Photos for the Sell Consultations page. All six were taken in the UK, according to their
  Pexels or Unsplash pages.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/consultations/ and use src: "/consultations/evening.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Both the Pexels and Unsplash licences are free for commercial use, credit optional.
*/
const PHOTOS = {
  // United Kingdom. Toa Heftiba, unsplash.com/photos/lUx8JtwReV0
  evening: { src: unsplash("1522785601066-4cac84ebfee6"), alt: "Woman sitting on a rug reading a book at home", focus: "50% 50%" },
  // Farnham. Jamie Street, unsplash.com/photos/gO-e20Et4w4
  phone: { src: unsplash("1531790934214-ace86906e161"), alt: "Person holding a smartphone", focus: "50% 50%" },
  // London. The Coach Space, pexels.com/photo/2977567
  newly: { src: pexels(2977567), alt: "Man and woman talking on outdoor steps", focus: "50% 40%" },
  // London. The Coach Space, pexels.com/photo/2977565
  busy: { src: pexels(2977565), alt: "Two professionals in a meeting by a large window", focus: "50% 45%" },
  // London. Luca Nicoletti, unsplash.com/photos/mNJVyLyiLtw
  online: { src: unsplash("1631377894885-22b7d88526e9"), alt: "Woman sitting on a sofa using her laptop", focus: "50% 40%" },
  // Stockport. Nathan J Hilton, pexels.com/photo/41282172
  build: { src: pexels(41282172), alt: "Two people working together on a laptop in a studio", focus: "50% 40%" },
};

function pexels(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
}

function unsplash(id) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70`;
}

/* Phones download a small copy, large screens a bigger one */
function Photo({ name, sizes }) {
  const { src, alt, focus } = PHOTOS[name];
  const remote = src.startsWith("https://");
  return (
    <img className="sph-img" alt={alt} loading="lazy" decoding="async" style={{ objectPosition: focus }}
      src={remote ? `${src}&w=1000` : src}
      srcSet={remote ? [480, 800, 1200].map((w) => `${src}&w=${w} ${w}w`).join(", ") : undefined}
      sizes={remote ? sizes : undefined} />
  );
}

/* Photo on one side, a short title and three points on the other */
export function PhotoStory({ photo, title, text, points, numbered = false, flip = false }) {
  const List = numbered ? "ol" : "ul";
  return (
    <div className={`sph-story${flip ? " sph-story--flip" : ""}`} data-sv>
      <div className="sph-story__photo"><Photo name={photo} sizes="(max-width: 800px) 100vw, 600px" /></div>
      <div className="sph-story__body">
        <h3 className="sph-title">{title}</h3>
        <p className="sph-text">{text}</p>
        <List className="sph-points">
          {points.map((p, i) => (
            <li key={p}>
              <span className="sph-mark" aria-hidden="true">
                {numbered ? i + 1 : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                )}
              </span>
              {p}
            </li>
          ))}
        </List>
      </div>
    </div>
  );
}

/* Cards with a photo on top: items = [[photo, title, text], ...] */
export function PhotoCards({ items }) {
  return (
    <ul className="sph-cards">
      {items.map(([photo, title, text], i) => (
        <li className="sph-card" key={title} data-sv style={{ "--i": i }}>
          <div className="sph-card__photo"><Photo name={photo} sizes="(max-width: 800px) 100vw, 400px" /></div>
          <div className="sph-card__body">
            <b className="sph-card__title">{title}</b>
            <p className="sph-text">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* One wide photo */
export function WidePhoto({ photo }) {
  return <div className="sph-wide"><Photo name={photo} sizes="(max-width: 1240px) 100vw, 1200px" /></div>;
}