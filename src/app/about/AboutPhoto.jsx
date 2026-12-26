import "./about-photos.css";

/*
  Photos for the about page. All five were taken in the UK, according to their
  Pexels or Unsplash pages. Both licences are free for commercial use, credit optional.

  To change a photo, edit its line in PHOTOS. To host one yourself (recommended),
  save it in public/about/ and use src: "/about/story.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.
*/
const PHOTOS = {
  founder: {
    src: "/assets/images/Satish Jassal.jpg",
    alt: "Satish Jassal, Falcoon founder and Strategy Engineer",
    focus: "50% 50%",
  },
  // London. Joaquin Carfagna, pexels.com/photo/18111270
  story: { src: pexels(18111270), alt: "Tower Bridge over the River Thames in London", focus: "50% 50%", wide: true },
  // Liverpool. Mulberry Digital, unsplash.com/photos/JJAP7m5pU3M
  programme: { src: unsplash("1639655187802-24a43fd7407d"), alt: "Man standing beside a large tyre in a gym", focus: "50% 35%" },
  // Manchester. Emma-Jane Hobden, unsplash.com/photos/Ilmq0RGBF3E
  box: { src: unsplash("1633509907796-ece8a21bdbcb"), alt: "Spoons filled with different superfood powders", focus: "50% 50%" },
  // London. The Coach Space, pexels.com/photo/2977567
  chat: { src: pexels(2977567), alt: "Man and woman talking on outdoor steps", focus: "50% 40%" },
  // London. The Coach Space, pexels.com/photo/2977565
  who: { src: pexels(2977565), alt: "Two professionals in a meeting by a large office window", focus: "50% 45%", wide: true },
};

function pexels(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
}

function unsplash(id) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70`;
}

/* Phones download a small copy, large screens a bigger one */
export default function AboutPhoto({ name }) {
  const { src, alt, focus, wide } = PHOTOS[name];
  const remote = src.startsWith("https://");
  return (
    <div className={`abp-photo abp-photo--${wide ? "story" : "card"}`}>
      <img
        className="abp-img"
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: focus }}
        src={remote ? `${src}&w=1000` : src}
        srcSet={remote ? [480, 800, 1200].map((w) => `${src}&w=${w} ${w}w`).join(", ") : undefined}
        sizes={remote ? "(max-width: 800px) 100vw, 560px" : undefined}
      />
    </div>
  );
}