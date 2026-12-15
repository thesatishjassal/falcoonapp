"use client";

import { useEffect, useRef, useState } from "react";
import "./hero-story.css";

/*
  Hero pictures: one photo per product, each telling the same three-step story.
  Example stories, not real client data.

  To change a picture: replace `photo`. To host it yourself (recommended), save it as
  public/hero/consultation.jpg and set photo: "/hero/consultation.jpg".
  `focus` is the part of the photo to keep in view: "left right" then "top bottom", in %.

  Photos: Pexels (free for commercial use, credit optional)
  consultations 36766896 and programmes 39219697 by Vitaly Gariev, products 13779116 by Supplements On Demand
*/
const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`;

const STORIES = [
  {
    id: "consultations",
    label: "Consultation",
    photo: pexels(36766896),
    alt: "Woman smiling and waving on a laptop video call at home",
    focus: "50% 40%",
    story: "A client books Tuesday, 11:30",
    steps: [
      ["pay", "£75 payment received", "Paid at booking"],
      ["video", "Meeting link sent", "By email, straight away"],
      ["bell", "Email reminder sent", "24 hours and 2 hours before"],
    ],
  },
  {
    id: "programmes",
    label: "Fitness programme",
    photo: pexels(39219697),
    alt: "Personal trainer going through a workout plan with a client in a gym",
    focus: "50% 40%",
    story: "A client joins your 12-week programme",
    steps: [
      ["pay", "Monthly payment received", "By card or Direct Debit"],
      ["chat", "Welcome message sent", "On WhatsApp, straight away"],
      ["bell", "Check-in reminder sent", "Automatically, by email"],
    ],
  },
  {
    id: "products",
    label: "Fitness product",
    photo: pexels(13779116),
    alt: "White tub of protein powder with a scoop",
    focus: "50% 50%",
    story: "A customer orders protein powder",
    steps: [
      ["pay", "£29 payment received", "Through your own checkout"],
      ["mail", "Order confirmation sent", "By email, straight away"],
      ["bell", "Reorder reminder sent", "Before they run out"],
    ],
  },
];

const ICONS = {
  pay: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  video: (<><rect x="3" y="6" width="12" height="12" rx="2" /><path d="M15 10.5l6-3v9l-6-3" /></>),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></>),
  bell: <path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4" />,
};

export default function HeroStory() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0); // changes on every switch, so the labels play again
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const ref = useRef(null);

  // no need to play while the hero is scrolled out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const show = (i) => {
    setActive(i);
    setRun((n) => n + 1);
  };

  return (
    <div className={`hs${paused || !onScreen ? " hs-still" : ""}`} ref={ref} role="group" aria-label="Example: what happens after someone buys">
      <div className="hs-row">
        {STORIES.map((s, i) => {
          const on = i === active;
          return (
            <div key={s.id} className={`hs-panel${on ? " on" : ""}`}>
              <img className="hs-photo" src={s.photo} alt={s.alt} style={{ objectPosition: s.focus }}
                fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
              <button type="button" className="hs-tab" aria-pressed={on} onClick={() => !on && show(i)}>
                <span>{s.label}</span>
              </button>
              {on && (
                <div className="hs-story" key={run}>
                  <p>{s.story}</p>
                  <ol>
                    {s.steps.map(([icon, title, note], n) => (
                      <li key={title} className={`hs-${icon}`} style={{ "--n": n }}>
                        <span className="hs-ico">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
                        </span>
                        <span><strong>{title}</strong><small>{note}</small></span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="hs-foot">
        {/* when the bar is full, the next picture opens */}
        <span className="hs-bar" aria-hidden="true"><i key={run} onAnimationEnd={() => show((active + 1) % STORIES.length)} /></span>
        <span>Example</span>
        <button type="button" className="hs-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
