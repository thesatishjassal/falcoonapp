import "./prg-photos.css";

/*
  Photos for the Sell Fitness Programmes page. Their pages confirm a UK location for `session` and
  `follower`. `online` is tagged "london". The last three are by a London-based
  personal trainer, but their pages do not say where they were taken.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/programmes/ and use src: "/programmes/session.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Both the Pexels and Unsplash licences are free for commercial use, credit optional.
*/
const PHOTOS = {
  // Liverpool. Mulberry Digital, unsplash.com/photos/JJAP7m5pU3M
  session: { src: unsplash("1639655187802-24a43fd7407d"), alt: "Man standing beside a large tyre in a gym", focus: "50% 35%" },
  // Bristol. Georgia de Lotz, unsplash.com/photos/nNOSGTNPZFE
  follower: { src: unsplash("1652947700719-e24c1d941fe6"), alt: "Person holding a phone", focus: "50% 50%" },
  // Tagged London. Chuko Cribb, unsplash.com/photos/4XJcFMeBoZc
  online: { src: unsplash("1639414303304-6e54ad2f63a0"), alt: "Woman standing on a yoga mat in front of a window", focus: "50% 35%" },
  // April Laugh, unsplash.com/photos/F9UIMBsoGi8
  moving: { src: unsplash("1635863813473-1fde7982c70c"), alt: "Woman holding two orange kettlebells above her head", focus: "50% 30%" },
  // April Laugh, unsplash.com/photos/zu2h7gIRZBg
  following: { src: unsplash("1635863945120-b2edcc6d9756"), alt: "Three women in sportswear standing together", focus: "50% 30%" },
  // April Laugh, unsplash.com/photos/mYb7Mf-T9rI
  client: { src: unsplash("1635863840074-4f967862da03"), alt: "Woman in blue sportswear holding yellow dumbbells", focus: "50% 35%" },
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
export function PhotoStory({ photo, title, text, points, numbered = false, flip = false, gap = false, tall = false }) {
  const List = numbered ? "ol" : "ul";
  return (
    <div className={`sph-story${flip ? " sph-story--flip" : ""}${gap ? " sph-story--gap" : ""}${tall ? " sph-story--tall" : ""}`} data-sv>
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