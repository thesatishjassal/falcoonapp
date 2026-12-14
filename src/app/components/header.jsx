"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fraunces } from "next/font/google";
import "./header.css";

const CALENDLY = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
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

const PRODUCTS = [
  {
    href: "/sell-consultations",
    icon: "consult",
    title: "Sell Consultations",
    text: "Clients book and pay before they talk to you.",
  },
  {
    href: "/sell-fitness-products",
    icon: "products",
    title: "Sell Fitness Products",
    text: "Sell supplements, plans and digital products 24/7.",
  },
  {
    href: "/sell-fitness-programmes",
    icon: "programmes",
    title: "Sell Fitness Programmes",
    text: "A system that brings clients daily, not randomly.",
  },
];

const LINKS = [
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/help", "Support"],
  ["/team", "Team"],
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const triggerRef = useRef(null);
  const pathname = usePathname();

  const closeMenu = () => {
    setIsOpen(false);
    setProductsOpen(false);
  };

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);
  const productsActive = PRODUCTS.some((p) => isActive(p.href));
  const linkProps = (href) => ({
    "aria-current": isActive(href) ? "page" : undefined,
  });

  /* outside click + Escape */
  useEffect(() => {
    if (!isOpen && !productsOpen) return;

    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") {
        if (productsOpen) triggerRef.current?.focus();
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, productsOpen]);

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
  }, [pathname]);

  return (
    <header
      className={`hdr ${fraunces.variable}${scrolled ? " hdr--scrolled" : ""}${isOpen ? " hdr--drawer" : ""}`}
      ref={headerRef}
    >
      <div className="hdr__bar">
        {/* Logo */}
        <Link href="/" className="hdr__logo" onClick={closeMenu} aria-label="Falcoon home">
          <svg viewBox="0 4 150 58" width="112" height="43" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <text x="6" y="46" fontFamily="var(--font-fraunces), Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="56" fill="#96702f">
              f
            </text>
            <text x="30" y="41" fontFamily="var(--font-fraunces), Georgia, serif" fontWeight="600" fontSize="30" letterSpacing="0.2" fill="#241f1c">
              alcoon
            </text>
          </svg>
        </Link>

        {/* Desktop nav + CTA */}
        <div className="hdr__desktop">
          <nav className="hdr__nav" aria-label="Main navigation">
            <Link href="/about" className="hdr__link" {...linkProps("/about")}>
              About
            </Link>

            <div className={`hdr__products${productsOpen ? " hdr__products--open" : ""}`}>
              <button
                type="button"
                ref={triggerRef}
                className="hdr__link hdr__trigger"
                data-active={productsActive ? "true" : undefined}
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-controls="hdr-products-menu"
              >
                Products
                <span className="hdr__caret" aria-hidden="true" />
              </button>

              <div className="hdr__menu" id="hdr-products-menu">
                <div className="hdr__menu-in">
                  {PRODUCTS.map((p) => (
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
                </div>
              </div>
            </div>

            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="hdr__link" {...linkProps(href)}>
                {label}
              </Link>
            ))}
          </nav>

          <a href={CALENDLY} className="hdr__btn" target="_blank" rel="noopener noreferrer">
            <Icon name="calendar" size={15} />
            Book Free Audit
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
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
          {PRODUCTS.map((p) => (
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
            {[["/about", "About"], ...LINKS].map(([href, label]) => (
              <Link key={href} href={href} className="hdr__drawer-link" onClick={closeMenu} {...linkProps(href)}>
                {label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </nav>

        <a href={CALENDLY} className="hdr__btn hdr__btn--block" onClick={closeMenu} target="_blank" rel="noopener noreferrer">
          <Icon name="calendar" size={16} />
          Book Free Website Audit
        </a>
      </div>
    </header>
  );
}
