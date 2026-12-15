import "./home-photos.css";

/*
  Photos for the home page. All three were taken in the UK, according to their
  Pexels or Unsplash pages.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/home/ and use src: "/home/evening.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Both the Pexels and Unsplash licences are free for commercial use, credit optional.
*/
const PHOTOS = {
  // United Kingdom. Toa Heftiba, unsplash.com/photos/lUx8JtwReV0
  evening: { src: unsplash("1522785601066-4cac84ebfee6"), alt: "Woman sitting on a rug reading a book at home", focus: "50% 50%" },
  // London. Luca Nicoletti, unsplash.com/photos/mNJVyLyiLtw
  setup: { src: unsplash("1631377894885-22b7d88526e9"), alt: "Woman sitting on a sofa using her laptop", focus: "50% 40%" },
  // London. The Coach Space, pexels.com/photo/2977581
  call: { src: pexels(2977581), alt: "Two professionals talking in a modern office", focus: "50% 45%" },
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
    <img className="hph-img" alt={alt} loading="lazy" decoding="async" style={{ objectPosition: focus }}
      src={remote ? `${src}&w=1000` : src}
      srcSet={remote ? [480, 800, 1200].map((w) => `${src}&w=${w} ${w}w`).join(", ") : undefined}
      sizes={remote ? sizes : undefined} />
  );
}

/* Photo on one side, a short title and three points on the other */
export function PhotoStory({ photo, title, text, points, numbered = false, flip = false, gap = false, children }) {
  const List = numbered ? "ol" : "ul";
  return (
    <div className={`hph-story${flip ? " hph-story--flip" : ""}${gap ? " hph-story--gap" : ""}`}>
      <div className="hph-story__photo"><Photo name={photo} sizes="(max-width: 800px) 100vw, 600px" /></div>
      <div className="hph-story__body">
        <h3 className="hph-title">{title}</h3>
        <p className="hph-text">{text}</p>
        <List className="hph-points">
          {points.map((p, i) => (
            <li key={p}>
              <span className="hph-mark" aria-hidden="true">
                {numbered ? i + 1 : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                )}
              </span>
              {p}
            </li>
          ))}
        </List>
        {children && <div className="hph-action">{children}</div>}
      </div>
    </div>
  );
}