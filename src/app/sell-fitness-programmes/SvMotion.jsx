"use client";

import { useEffect } from "react";

/* Scroll reveal for elements marked data-sv.
   - Nothing is hidden until this runs, so no-JS visitors see everything.
   - Respects "reduce motion": does nothing at all.
   - Elements already on screen are shown at once (no flash on load). */
export default function SvMotion() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-sv]"));
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("sv-in");
    });
    document.documentElement.classList.add("sv-js");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("sv-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => {
      if (!el.classList.contains("sv-in")) io.observe(el);
    });

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("sv-js");
    };
  }, []);

  return null;
}
