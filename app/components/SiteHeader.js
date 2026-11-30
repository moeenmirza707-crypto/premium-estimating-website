"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Premium Estimating home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 42 42" fill="none">
              <path d="M5 34V15.5L21 6l16 9.5V34" stroke="currentColor" strokeWidth="2" />
              <path d="M13 34V22h16v12M18 22v12m7-12v12M5 34h32" stroke="currentColor" strokeWidth="2" />
              <path d="m9 15 12-7 12 7" stroke="#C9A96E" strokeWidth="2.5" />
            </svg>
          </span>
          <span className="brand-copy">
            <span className="brand-name">PREMIUM</span>
            <span className="brand-subtitle">ESTIMATING</span>
          </span>
        </Link>

        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={`primary-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="nav-quote" href="/contact" onClick={() => setMenuOpen(false)}>
            Get a quote <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
