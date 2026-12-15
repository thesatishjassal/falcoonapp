import "./sfp-photos.css";

/*
  Photos for the Sell Fitness Products page. All six were taken in the UK, according to their
  Pexels or Unsplash pages.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/products/ and use src: "/products/sleep.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Both the Pexels and Unsplash licences are free for commercial use, credit optional.
*/
const PHOTOS = {
  // Kent. Jimmyk photos, pexels.com/photo/38422116
  sleep: { src: pexels(38422116), alt: "Large bed in a warm, softly lit room", focus: "50% 55%" },
  // London. Luca Nicoletti, unsplash.com/photos/mNJVyLyiLtw
  buyer: { src: unsplash("1631377894885-22b7d88526e9"), alt: "Woman sitting on a sofa using her laptop", focus: "50% 40%" },
  // Liverpool. Mulberry Digital, unsplash.com/photos/JJAP7m5pU3M
  trainer: { src: unsplash("1639655187802-24a43fd7407d"), alt: "Man standing beside a large tyre in a gym", focus: "50% 35%" },
  // London. Christopher Browne, pexels.com/photo/41128031
  nutrition: { src: pexels(41128031), alt: "Bowl of oats topped with blueberries and pumpkin seeds", focus: "50% 50%" },
  // Manchester. Emma-Jane Hobden, unsplash.com/photos/Ilmq0RGBF3E
  range: { src: unsplash("1633509907796-ece8a21bdbcb"), alt: "Spoons filled with different superfood powders", focus: "50% 50%" },
  // Bath. Rhys James, pexels.com/photo/632527
  parcel: { src: pexels(632527), alt: "Red British post box in a stone wall", focus: "50% 50%" },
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
export function PhotoStory({ photo, title, text, points, numbered = false, flip = false, gap = false }) {
  const List = numbered ? "ol" : "ul";
  return (
    <div className={`sph-story${flip ? " sph-story--flip" : ""}${gap ? " sph-story--gap" : ""}`} data-sv>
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