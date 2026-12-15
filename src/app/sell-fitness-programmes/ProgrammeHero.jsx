"use client";

import { useEffect, useRef, useState } from "react";
import "./programme-hero.css";

/*
  Hero picture: one follower who becomes an online client. Example story, not real client data.

  To change the photo, edit PHOTO. To host it yourself (recommended), save it as
  public/hero/online-coach.jpg and set src: "/hero/online-coach.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Photo: Kampus Production, Pexels (free for commercial use, credit optional)
*/
const PHOTO = {
  src: "https://images.pexels.com/photos/8173439/pexels-photo-8173439.jpeg?auto=compress&cs=tinysrgb&w=1100",
  alt: "Fitness coach leading an online class from home, talking to the camera",
  focus: "50% 30%",
};

const STEPS = [
  ["chat", "Follower asks on WhatsApp", "Tue 9:40pm"],
  ["calendar", "Free video call booked", "Tue 9:43pm"],
  ["check", "£249 monthly payment received", "Thu 10:35am"],
  ["send", "Welcome message sent", "Thu 10:36am"],
];

const ICONS = {
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  send: <path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" />,
};

export default function ProgrammeHero() {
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
    <div className={`onl${paused || !onScreen ? " onl-still" : ""}`} ref={ref} role="group" aria-label="Example: one follower, from first message to first online workout">
      <div className="onl-photo">
        <img src={PHOTO.src} alt={PHOTO.alt} style={{ objectPosition: PHOTO.focus }} fetchPriority="high" decoding="async" />
      </div>

      <div className="onl-card">
        <div className="onl-top">
          <span>Example client</span>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
            </svg>
          </button>
        </div>
        <ol key={run}>
          {STEPS.map(([icon, text, time], i) => (
            <li key={text} className={`onl-${icon}`} style={{ "--n": i }}>
              <span className="onl-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
              </span>
              <b>{text}</b>
              <time>{time}</time>
            </li>
          ))}
        </ol>
        {/* last line of the story; when its pause is over, the story plays again */}
        <p key={`end${run}`} className="onl-end">
          <b>First online workout</b>
          <time>Mon 7:00am</time>
          <i aria-hidden="true" onAnimationEnd={(e) => { e.stopPropagation(); setRun((n) => n + 1); }} />
        </p>
      </div>
    </div>
  );
}
