"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import localFont from "next/font/local";
import { calendlyUrl } from "../lib/site-config";
import "./header.css";


const CALENDLY = calendlyUrl;

const fraunces = localFont({
  src: "./fonts/Fraunces.woff2",
  weight: "600",
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans.woff2",
  weight: "100 900",
  variable: "--font-dm-sans",
  display: "swap",
});

/* Small line icons (decorative; the product name always sits beside). */
const ICONS = {
  consult: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" />
    </>
  ),
  products: (
    <>
      <path d="M3 8h18l-2 12H5z" />
      <path d="M8 8l4-5 4 5M9 13v3M15 13v3" />
    </>
  ),
  programmes: <path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="1" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  /* explore */
  faq: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.200.9-1.200 1.800M12 16.500h.01" />
    </>
  ),
  support: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,
  about: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.500 20a6.500 6.500 0 0 1 13 0M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14.200a6.500 6.500 0 0 1 3.500 5.800" />
    </>
  ),
  /* calculators */
  flame: <path d="M12 3c.8 3.6 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.1 1-3.6 2.2-4.6.1 1.6.8 2.6 1.8 2.9C10 8.8 10.6 5.5 12 3z" />,
  pie: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9l6.4 6.400M12 12H3" />
    </>
  ),
  egg: <path d="M7 12c0-4.2 2.2-8 5-8s5 3.8 5 8M5 12h14a7 7 0 0 1-14 0zM12 19v2M9 21h6" />,
  drop: <path d="M12 3s6.5 6.6 6.5 11.200a6.5 6.5 0 0 1-13 0C5.5 9.6 12 3 12 3zM9 14.500a3 3 0 0 0 3 3" />,
  shoe: <path d="M3 18v-8.500l3.5 1.500L10 7.500l3.5 4.5 5 1.700a3.6 3.6 0 0 1 2.5 3.400V18zM3 15h18M11 10l1.5-1.2" />,
  moon: <path d="M20 14.500A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.500z" />,
  bolt: <path d="M13 3L5 13.500h6L10 21l9-11h-6.500z" />,
  plate: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  watch: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.500v4l2.5 2M9.5 3h5M12 3v3" />
    </>
  ),
  heart: <path d="M12 20s-8.5-4.9-8.5-10.900A4.6 4.6 0 0 1 12 6.900a4.6 4.6 0 0 1 8.5 2.200C20.5 15.1 12 20 12 20zM7 12h2.500l1.5-2.5 2 5 1.5-2.500H17" />,
  scale: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 10a5.5 5.5 0 0 1 8 0l-1.8 2H9.800zM12 12l.8-2" />
    </>
  ),
  tape: (
    <>
      <rect x="3" y="8" width="18" height="8" rx="1.5" />
      <path d="M7 8v3M10.3 8v4.500M13.7 8v3M17 8v4.5" />
    </>
  ),
  percent: (
    <>
      <circle cx="7.5" cy="7.5" r="2.8" />
      <circle cx="16.5" cy="16.5" r="2.8" />
      <path d="M18.5 5.500l-13 13" />
    </>
  ),
  flag: <path d="M6 21V4M6 5h12l-3 3.5 3 3.500H6" />,
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

/* The logo is drawn here, so there is no image file to load or lose. */
function Logo() {
  return (
    <svg className="hdr__logo-img" viewBox="4.42 4.93 123.83 52.99" width="94" height="40" aria-hidden="true" focusable="false">
      <path fill="#96702f" d="M17.17 25.28 18.49 21.75H25.1Q26.08 21.75 26.59 22.03Q27.11 22.31 27.11 23.07Q27.11 23.66 26.68 24.16Q26.24 24.66 25.47 24.97Q24.7 25.28 23.67 25.28ZM8.86 23.1Q8.86 22.48 9.33 22.09Q9.81 21.7 10.79 21.7H13.87L15.04 16.68Q16.25 11.48 19.03 8.7Q21.82 5.93 26.61 5.93Q29.49 5.93 30.92 7.14Q32.35 8.34 32.35 9.94Q32.35 11.64 31.37 12.67Q30.39 13.69 28.79 13.69Q27.78 13.69 26.92 13.23Q26.05 12.76 25.28 12.18Q24.51 11.59 23.75 11.13Q23 10.66 22.18 10.66Q21.06 10.66 20.31 11.41Q19.55 12.15 19.27 13.35Q19.1 14.3 19.43 15.44Q19.75 16.57 20.22 17.8Q20.7 19.04 20.98 20.3Q21.26 21.56 20.92 22.76L14.43 46.95Q14.23 47.79 14.12 48.45Q14.01 49.11 14.01 49.61Q14.01 50.42 14.46 50.93Q14.9 51.43 15.34 51.89Q15.77 52.36 15.77 53.06Q15.77 54.04 14.69 54.93Q13.62 55.83 11.92 56.37Q10.23 56.92 8.35 56.92Q6.28 56.92 5.68 55.46Q5.08 54.01 5.89 51.15L12.36 28.42Q12.83 26.68 12.48 25.9Q12.13 25.11 10.56 24.8Q9.5 24.33 9.18 23.92Q8.86 23.52 8.86 23.1Z" />
      <path fill="#241f1c" d="M40.27 39.09V38.78L39.99 38.72V29.77Q39.99 28.71 39.46 28.14Q38.92 27.56 37.95 27.56Q37.06 27.56 36.58 27.94Q36.1 28.31 36.1 28.87V30.19Q36.1 31.09 35.5 31.57Q34.91 32.06 33.81 32.06Q32.88 32.06 32.4 31.62Q31.92 31.18 31.92 30.41Q31.92 29.46 32.7 28.56Q33.48 27.65 34.99 27.06Q36.51 26.46 38.73 26.46Q41.49 26.46 42.83 27.58Q44.17 28.7 44.17 30.61V38.41Q44.17 38.83 44.35 39.03Q44.52 39.24 44.84 39.24Q45.16 39.24 45.33 39.09Q45.49 38.93 45.62 38.77Q45.69 38.66 45.78 38.59Q45.87 38.52 46 38.52Q46.19 38.52 46.27 38.66Q46.36 38.8 46.36 39.02Q46.36 39.53 46.01 40.07Q45.66 40.61 44.96 40.99Q44.27 41.38 43.22 41.38Q41.88 41.38 41.08 40.77Q40.27 40.16 40.27 39.09ZM31.29 37.87Q31.29 35.99 32.96 34.84Q34.63 33.68 37.63 33.68Q38.61 33.68 39.4 33.84Q40.19 34.01 40.75 34.3L40.42 35.26Q39.91 35.02 39.38 34.88Q38.85 34.74 38.23 34.74Q36.99 34.74 36.29 35.38Q35.59 36.02 35.59 37.15Q35.59 38.27 36.19 38.87Q36.78 39.47 37.73 39.47Q38.53 39.47 39.28 39.1Q40.02 38.73 40.53 38.08L40.86 38.93Q40.03 40.1 38.65 40.74Q37.26 41.38 35.7 41.38Q33.73 41.38 32.51 40.4Q31.29 39.42 31.29 37.87ZM54.09 19.66V38.6Q54.09 39.06 54.22 39.28Q54.35 39.5 54.62 39.59L55.19 39.74Q55.48 39.83 55.61 39.99Q55.75 40.15 55.75 40.38Q55.75 40.67 55.55 40.84Q55.36 41 54.92 41H49.01Q48.59 41 48.4 40.84Q48.2 40.67 48.2 40.38Q48.2 40.16 48.34 40Q48.47 39.84 48.76 39.74L49.34 39.59Q49.61 39.48 49.74 39.27Q49.87 39.06 49.87 38.6V22.18Q49.87 21.8 49.75 21.64Q49.64 21.47 49.38 21.43L48.59 21.37Q48.32 21.29 48.2 21.16Q48.08 21.02 48.08 20.81Q48.08 20.57 48.23 20.42Q48.38 20.27 48.77 20.12L51.56 19.1Q52.16 18.88 52.5 18.79Q52.85 18.7 53.11 18.7Q53.6 18.7 53.85 18.96Q54.09 19.22 54.09 19.66ZM71.47 30.58Q71.47 31.43 70.88 32.02Q70.28 32.6 69.3 32.6Q68.32 32.6 67.82 32.07Q67.31 31.54 67.31 30.66V30.19Q67.31 29.16 66.69 28.54Q66.05 27.92 64.99 27.92Q64.05 27.92 63.3 28.49Q62.54 29.06 62.11 30.12Q61.67 31.19 61.67 32.67Q61.67 34.55 62.31 35.85Q62.95 37.15 64.07 37.81Q65.2 38.48 66.64 38.48Q67.91 38.48 68.87 37.95Q69.82 37.43 70.38 36.48Q70.63 36.19 70.79 36.08Q70.96 35.98 71.12 35.98Q71.36 35.98 71.47 36.19Q71.57 36.41 71.56 36.7Q71.5 37.97 70.67 39.03Q69.85 40.1 68.46 40.74Q67.07 41.38 65.27 41.38Q63.1 41.38 61.43 40.48Q59.75 39.59 58.8 37.98Q57.85 36.38 57.85 34.2Q57.85 32 58.8 30.25Q59.75 28.49 61.48 27.47Q63.2 26.45 65.55 26.45Q67.38 26.45 68.7 27.01Q70.03 27.58 70.75 28.51Q71.47 29.45 71.47 30.58ZM81.69 26.45Q84.02 26.45 85.77 27.4Q87.52 28.34 88.51 30.03Q89.49 31.71 89.49 33.95Q89.49 36.06 88.48 37.74Q87.47 39.42 85.68 40.4Q83.89 41.38 81.54 41.38Q79.23 41.38 77.48 40.41Q75.73 39.45 74.75 37.77Q73.75 36.08 73.75 33.88Q73.75 31.73 74.77 30.06Q75.78 28.38 77.56 27.42Q79.35 26.45 81.69 26.45ZM82.75 39.8Q83.77 39.65 84.4 38.86Q85.02 38.08 85.19 36.7Q85.36 35.31 85 33.38Q84.66 31.45 84 30.19Q83.34 28.94 82.44 28.38Q81.54 27.83 80.49 28.01Q79.45 28.18 78.83 28.96Q78.21 29.75 78.05 31.12Q77.89 32.5 78.24 34.45Q78.58 36.37 79.25 37.62Q79.91 38.87 80.81 39.42Q81.7 39.98 82.75 39.8ZM99.75 26.45Q102.08 26.45 103.83 27.4Q105.59 28.34 106.57 30.03Q107.55 31.71 107.55 33.95Q107.55 36.06 106.54 37.74Q105.53 39.42 103.75 40.4Q101.96 41.38 99.6 41.38Q97.3 41.38 95.55 40.41Q93.8 39.45 92.81 37.77Q91.82 36.08 91.82 33.88Q91.82 31.73 92.83 30.06Q93.84 28.38 95.63 27.42Q97.41 26.45 99.75 26.45ZM100.82 39.8Q101.84 39.65 102.46 38.86Q103.08 38.08 103.26 36.7Q103.43 35.31 103.07 33.38Q102.72 31.45 102.06 30.19Q101.41 28.94 100.5 28.38Q99.6 27.83 98.55 28.01Q97.52 28.18 96.9 28.96Q96.27 29.75 96.12 31.12Q95.96 32.5 96.3 34.45Q96.65 36.37 97.31 37.62Q97.97 38.87 98.87 39.42Q99.77 39.98 100.82 39.8ZM115.88 27.47V38.6Q115.88 39.06 116.02 39.27Q116.15 39.48 116.42 39.59L116.96 39.74Q117.44 39.94 117.44 40.34Q117.44 41 116.6 41H110.81Q110.39 41 110.2 40.84Q110 40.67 110 40.38Q110 40.16 110.13 40Q110.26 39.84 110.54 39.74L111.14 39.59Q111.41 39.48 111.54 39.27Q111.67 39.06 111.67 38.6V30.01Q111.67 29.62 111.56 29.45Q111.44 29.29 111.19 29.24L110.39 29.18Q110.12 29.12 110 28.98Q109.88 28.85 109.88 28.64Q109.88 28.38 110.03 28.23Q110.17 28.09 110.57 27.94L113.36 26.91Q113.93 26.7 114.28 26.61Q114.62 26.52 114.94 26.52Q115.4 26.52 115.64 26.79Q115.88 27.05 115.88 27.47ZM115.43 30.81 114.74 30.11 115.33 29.59Q117.23 27.84 118.65 27.15Q120.07 26.45 121.31 26.45Q123.25 26.45 124.43 27.68Q125.6 28.91 125.6 30.98V38.55Q125.6 39.05 125.75 39.27Q125.89 39.5 126.17 39.59L126.7 39.74Q127 39.84 127.13 40Q127.25 40.16 127.25 40.38Q127.25 40.67 127.06 40.84Q126.86 41 126.44 41H120.64Q119.8 41 119.8 40.34Q119.8 39.94 120.26 39.74L120.83 39.59Q121.13 39.48 121.26 39.26Q121.39 39.03 121.39 38.55V31.59Q121.39 30.27 120.74 29.62Q120.1 28.97 119.02 28.97Q118.34 28.97 117.59 29.29Q116.83 29.6 116.03 30.29Z" />
    </svg>
  );
}

/* status: "live" = link, "soon" = "Coming soon" label with no link. Keep in step with the homepage. */
const PRODUCTS = [
  {
    href: "/sell-consultations",
    status: "live",
    icon: "consult",
    title: "Sell Consultations",
    text: "Clients book and pay before they talk to you.",
  },
  {
    href: "/sell-fitness-products",
    status: "soon",
    icon: "products",
    title: "Sell Fitness Products",
    text: "Sell supplements, plans and digital products 24/7.",
  },
  {
    href: "/sell-fitness-programmes",
    status: "soon",
    icon: "programmes",
    title: "Sell Fitness Programmes",
    text: "A system that brings clients daily, not randomly.",
  },
];

/* [address, name, icon]. Keep in step with calculators.js */
const CALCULATORS = [
  ["Every day", [
    ["calories", "Daily calories", "flame"],
    ["macros", "Macros", "pie"],
    ["protein", "Protein", "egg"],
    ["water", "Water", "drop"],
    ["steps", "Steps", "shoe"],
    ["sleep", "Bedtime", "moon"],
  ]],
  ["Workouts", [
    ["calories-burned", "Calories burned", "bolt"],
    ["one-rep-max", "One-rep max", "programmes"],
    ["plates", "Plate loader", "plate"],
    ["pace", "Running pace", "watch"],
    ["heart-rate", "Heart rate zones", "heart"],
  ]],
  ["Body and goals", [
    ["bmi", "BMI", "scale"],
    ["waist", "Waist to height", "tape"],
    ["body-fat", "Body fat", "percent"],
    ["goal-date", "Goal date", "flag"],
  ]],
];

/* [address, name, icon, short description] */
const EXPLORE = [
  ["/about", "About", "about", "Who we are and what we do."],
  ["/team", "Team", "team", "Meet the people behind Falcoon."],
  ["/faq", "FAQ", "faq", "Quick answers to common questions."],
  ["/help", "Support", "support", "Get help from our team."],
];

const CTA = "Book free audit";

/* A product that isn't on sale yet: same look as a menu item, but not a link. */
function SoonItem({ product, drawer }) {
  return (
    <div aria-disabled="true" className={`hdr__item hdr__item--soon${drawer ? " hdr__item--drawer" : ""}`}>
      <span className="hdr__item-icon">
        <Icon name={product.icon} size={19} />
      </span>
      <span className="hdr__item-copy">
        <strong className="hdr__item-title">{product.title}</strong>
        <span className="hdr__soon">Waiting list</span>
      </span>
    </div>
  );
}

/* One dropdown in the desktop bar. Opens on mouse hover, click, tap or keyboard. */
function Dropdown({ id, label, wide, active, open, setOpen, children }) {
  const closeTimer = useRef(null);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  const close = () => setOpen((now) => (now === id ? null : now));

  return (
    <div
      className={`hdr__drop${open ? " hdr__drop--open" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        setOpen(id);
      }}
      onPointerLeave={(e) => {
        /* a short delay stops the menu closing by accident */
        if (e.pointerType === "mouse") closeTimer.current = setTimeout(close, 160);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <button
        type="button"
        id={`hdr-${id}-button`}
        className="hdr__link hdr__trigger"
        data-active={active ? "true" : undefined}
        onClick={(e) => {
          /* with a mouse the menu is already open from hover, so a click keeps it open */
          const mouse = e.nativeEvent.pointerType === "mouse";
          setOpen((now) => (mouse || now !== id ? id : null));
        }}
        aria-expanded={open}
        aria-controls={`hdr-${id}-menu`}
      >
        {label}
        <span className="hdr__caret" aria-hidden="true" />
      </button>
      <div className={`hdr__menu${wide ? " hdr__menu--wide" : ""}`} id={`hdr-${id}-menu`}>
        {children}
      </div>
    </div>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [menu, setMenu] = useState(null); /* open desktop menu: "products", "calculators", "explore" or null */
  const [calcsOpen, setCalcsOpen] = useState(false); /* calculators list in the phone menu */
  const [exploreOpen, setExploreOpen] = useState(false); /* explore list in the phone menu */
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const pathname = usePathname();

  const closeMenu = () => {
    setIsOpen(false);
    setMenu(null);
  };

  /* "/help" must not light up on "/helpcenter", so match whole path parts */
  const isActive = (href) => pathname === href || Boolean(pathname?.startsWith(`${href}/`));
  const productsActive = PRODUCTS.some((p) => isActive(p.href));
  const exploreActive = EXPLORE.some(([href]) => isActive(href));
  const calcsActive = isActive("/calculators");
  /* "/calculators" on its own opens Daily calories */
  const calcProps = (slug) => ({
    href: `/calculators/${slug}`,
    onClick: closeMenu,
    "aria-current":
      pathname === `/calculators/${slug}` || (slug === "calories" && pathname === "/calculators") ? "page" : undefined,
  });
  const linkProps = (href) => ({
    "aria-current": isActive(href) ? "page" : undefined,
  });

  /* outside click + Escape */
  useEffect(() => {
    if (!isOpen && !menu) return;

    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") {
        /* send keyboard focus back to the button that opened the menu */
        if (isOpen) toggleRef.current?.focus();
        else if (headerRef.current?.contains(document.activeElement)) document.getElementById(`hdr-${menu}-button`)?.focus();
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, menu]);

  /* lock page scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* shadow once the page scrolls; close drawer on desktop resize */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onResize = () => {
      if (window.innerWidth > 960) closeMenu();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* close menus when the route changes */
  useEffect(() => {
    closeMenu();
    setCalcsOpen(Boolean(pathname?.startsWith("/calculators")));
    setExploreOpen(EXPLORE.some(([href]) => pathname === href || pathname?.startsWith(`${href}/`)));
  }, [pathname]);

  return (
    <header
      className={`hdr ${fraunces.variable} ${dmSans.variable}${scrolled ? " hdr--scrolled" : ""}`}
      ref={headerRef}
    >
      <div className="hdr__bar">
        {/* Logo */}
        <Link href="/" className="hdr__logo" onClick={closeMenu} aria-label="Falcoon home">
          <Logo />
        </Link>

        {/* Desktop nav + CTA */}
        <div className="hdr__desktop">
          <nav className="hdr__nav" aria-label="Main navigation">
            <Dropdown id="products" label="Products" active={productsActive} open={menu === "products"} setOpen={setMenu}>
              <div className="hdr__menu-in">
                {PRODUCTS.map((p) => p.status !== "live" ? <SoonItem key={p.href} product={p} /> : (
                  <Link key={p.href} href={p.href} className="hdr__item" onClick={closeMenu} {...linkProps(p.href)}>
                    <span className="hdr__item-icon">
                      <Icon name={p.icon} size={19} />
                    </span>
                    <span className="hdr__item-copy">
                      <strong className="hdr__item-title">{p.title}</strong>
                      <span className="hdr__item-text">{p.text}</span>
                    </span>
                    <span className="hdr__item-arrow">
                      <Icon name="arrow" size={16} />
                    </span>
                  </Link>
                ))}
                <Link href="/pricing" className="hdr__menu-foot" onClick={closeMenu}>
                  What does it cost? <b>See prices</b>
                </Link>
              </div>
            </Dropdown>

            <Dropdown id="calculators" label="Calculators" wide active={calcsActive} open={menu === "calculators"} setOpen={setMenu}>
              <div className="hdr__menu-in hdr__calcs">
                {CALCULATORS.map(([group, items]) => (
                  <div key={group} className="hdr__calcs-group">
                    <p className="hdr__calcs-title">{group}</p>
                    {items.map(([slug, name, icon]) => (
                      <Link key={slug} className="hdr__calc" {...calcProps(slug)}>
                        <span className="hdr__calc-icon">
                          <Icon name={icon} size={18} />
                        </span>
                        {name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </Dropdown>

            {/* <Link href="/pricing" className="hdr__link" onClick={closeMenu} {...linkProps("/pricing")}>
              Pricing
            </Link> */}

            <Dropdown id="explore" label="Explore" active={exploreActive} open={menu === "explore"} setOpen={setMenu}>
              <div className="hdr__menu-in">
                {EXPLORE.map(([href, label, icon, text]) => (
                  <Link key={href} href={href} className="hdr__item" onClick={closeMenu} {...linkProps(href)}>
                    <span className="hdr__item-icon">
                      <Icon name={icon} size={19} />
                    </span>
                    <span className="hdr__item-copy">
                      <strong className="hdr__item-title">{label}</strong>
                      <span className="hdr__item-text">{text}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </Dropdown>
          </nav>

          <a href={CALENDLY} className="hdr__btn" target="_blank" rel="noopener noreferrer">
            <Icon name="calendar" size={15} />
            {CTA}
          </a>
        </div>

        {/* Mobile: small booking button + menu toggle */}
        <a href={CALENDLY} className="hdr__btn hdr__btn--mini" target="_blank" rel="noopener noreferrer">
          {CTA}
        </a>
        <button
          type="button"
          ref={toggleRef}
          className={`hdr__toggle${isOpen ? " hdr__toggle--open" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="hdr-drawer"
        >
          <span className="hdr__toggle-line" />
          <span className="hdr__toggle-line" />
          <span className="hdr__toggle-line" />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`hdr__drawer${isOpen ? " hdr__drawer--open" : ""}`} id="hdr-drawer" aria-hidden={!isOpen} inert={!isOpen ? true : undefined}>
        <nav className="hdr__drawer-nav" aria-label="Mobile navigation">
          <p className="hdr__drawer-label">Products</p>
          {PRODUCTS.map((p) => p.status !== "live" ? <SoonItem key={p.href} product={p} drawer /> : (
            <Link key={p.href} href={p.href} className="hdr__item hdr__item--drawer" onClick={closeMenu} {...linkProps(p.href)}>
              <span className="hdr__item-icon">
                <Icon name={p.icon} size={19} />
              </span>
              <span className="hdr__item-copy">
                <strong className="hdr__item-title">{p.title}</strong>
                <span className="hdr__item-text">{p.text}</span>
              </span>
            </Link>
          ))}

          <div className="hdr__drawer-links">
            <button
              type="button"
              className="hdr__drawer-link hdr__drawer-toggle"
              onClick={() => setCalcsOpen((prev) => !prev)}
              aria-expanded={calcsOpen}
              aria-controls="hdr-drawer-calcs"
            >
              Calculators
              <span className="hdr__caret" aria-hidden="true" />
            </button>
            <div className="hdr__drawer-calcs" id="hdr-drawer-calcs" hidden={!calcsOpen}>
              {CALCULATORS.map(([group, items]) => (
                <div key={group} className="hdr__calcs-group">
                  <p className="hdr__calcs-title">{group}</p>
                  <div className="hdr__drawer-grid">
                    {items.map(([slug, name, icon]) => (
                      <Link key={slug} className="hdr__calc" {...calcProps(slug)}>
                        <span className="hdr__calc-icon">
                          <Icon name={icon} size={18} />
                        </span>
                        {name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* <Link href="/pricing" className="hdr__drawer-link" onClick={closeMenu} {...linkProps("/pricing")}>
              Pricing
              <Icon name="arrow" size={18} />
            </Link> */}
            <button
              type="button"
              className="hdr__drawer-link hdr__drawer-toggle"
              onClick={() => setExploreOpen((prev) => !prev)}
              aria-expanded={exploreOpen}
              aria-controls="hdr-drawer-explore"
            >
              Explore
              <span className="hdr__caret" aria-hidden="true" />
            </button>
            <div className="hdr__drawer-calcs" id="hdr-drawer-explore" hidden={!exploreOpen}>
              <div className="hdr__drawer-grid">
                {EXPLORE.map(([href, label, icon]) => (
                  <Link key={href} href={href} className="hdr__calc" onClick={closeMenu} {...linkProps(href)}>
                    <span className="hdr__calc-icon">
                      <Icon name={icon} size={18} />
                    </span>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <a href={CALENDLY} className="hdr__btn hdr__btn--block" onClick={closeMenu} target="_blank" rel="noopener noreferrer">
          <Icon name="calendar" size={16} />
          {CTA}
        </a>
      </div>
    </header>
  );
}