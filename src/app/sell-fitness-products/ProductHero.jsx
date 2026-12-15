"use client";

import { useEffect, useRef, useState } from "react";
import "./product-hero.css";

/*
  Hero picture: one late-night order that runs itself. Example story, not real client data.

  To change the photo, edit PHOTO. To host it yourself (recommended), save it as
  public/hero/product-buyer.jpg and set src: "/hero/product-buyer.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Photo: Ivan S, Pexels (free for commercial use, credit optional)
*/
const PHOTO = {
  src: "https://images.pexels.com/photos/7900317/pexels-photo-7900317.jpeg?auto=compress&cs=tinysrgb&w=1100",
  alt: "Woman in activewear at home with a yoga mat and her phone",
  focus: "50% 30%",
};

const STEPS = [
  ["basket", "12-week plan ordered, £49", "11:42pm"],
  ["layers", "Recipe book added, +£9", "11:42pm"],
  ["check", "£58 payment received", "11:43pm"],
  ["download", "Download sent by email", "11:43pm"],
];

const ICONS = {
  basket: <path d="M3 8h18l-2 11H5zM8 8l4-5 4 5" />,
  layers: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
};

export default function ProductHero() {
  const [run, setRun] = useState(0); // changes when the story starts again
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const ref = useRef(null);

  // no need to play while the hero is scrolled out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`fp${paused || !onScreen ? " fp-still" : ""}`} ref={ref} role="group" aria-label="Example: one order, from click to delivery">
      <div className="fp-photo">
        <img src={PHOTO.src} alt={PHOTO.alt} style={{ objectPosition: PHOTO.focus }} fetchPriority="high" decoding="async" />
      </div>

      <div className="fp-card">
        <div className="fp-top">
          <span>Example order</span>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
            </svg>
          </button>
        </div>
        <ol key={run}>
          {STEPS.map(([icon, text, time], i) => (
            <li key={text} className={`fp-${icon}`} style={{ "--n": i }}>
              <span className="fp-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
              </span>
              <b>{text}</b>
              <time>{time}</time>
            </li>
          ))}
        </ol>
        {/* last line of the story; when its pause is over, the story plays again */}
        <p key={`end${run}`} className="fp-end">
          <b>You wake up to a £58 sale</b>
          <time>7:00am</time>
          <i aria-hidden="true" onAnimationEnd={(e) => { e.stopPropagation(); setRun((n) => n + 1); }} />
        </p>
      </div>
    </div>
  );
}
