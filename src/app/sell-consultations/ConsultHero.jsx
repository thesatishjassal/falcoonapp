"use client";

import { useEffect, useRef, useState } from "react";
import "./consult-hero.css";

/*
  Hero picture: one client, from booking to a paid session. Example story, not real client data.

  To change the photo, edit PHOTO. To host it yourself (recommended), save it as
  public/hero/therapist.jpg and set src: "/hero/therapist.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Photo: Polina Zimmerman, Pexels (free for commercial use, credit optional)
*/
const PHOTO = {
  src: "https://images.pexels.com/photos/3958422/pexels-photo-3958422.jpeg?auto=compress&cs=tinysrgb&w=1100",
  alt: "Therapist listening and taking notes during a session",
  focus: "50% 35%",
};

const STEPS = [
  ["calendar", "Client books Thursday, 6:00pm", "Mon 9:14pm"],
  ["check", "£75 payment received", "Mon 9:15pm"],
  ["video", "Video link sent by email", "Mon 9:15pm"],
  ["bell", "WhatsApp reminder sent", "Thu 4:00pm"],
];

const ICONS = {
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  video: (<><rect x="2.5" y="6" width="13" height="12" rx="2" /><path d="M15.5 10.5l6-3.5v10l-6-3.5z" /></>),
  bell: (<><path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 21h4" /></>),
};

export default function ConsultHero() {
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
    <div className={`ch${paused || !onScreen ? " ch-still" : ""}`} ref={ref} role="group" aria-label="Example: one booking, from click to paid session">
      <div className="ch-photo">
        <img src={PHOTO.src} alt={PHOTO.alt} style={{ objectPosition: PHOTO.focus }} fetchPriority="high" decoding="async" />
      </div>

      <div className="ch-card">
        <div className="ch-top">
          <span>Example booking</span>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
            </svg>
          </button>
        </div>
        <ol key={run}>
          {STEPS.map(([icon, text, time], i) => (
            <li key={text} className={`ch-${icon}`} style={{ "--n": i }}>
              <span className="ch-ico">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
              </span>
              <b>{text}</b>
              <time>{time}</time>
            </li>
          ))}
        </ol>
        {/* last line of the story; when its pause is over, the story plays again */}
        <p key={`end${run}`} className="ch-end">
          <b>Session starts, already paid</b>
          <time>Thu 6:00pm</time>
          <i aria-hidden="true" onAnimationEnd={(e) => { e.stopPropagation(); setRun((n) => n + 1); }} />
        </p>
      </div>
    </div>
  );
}
