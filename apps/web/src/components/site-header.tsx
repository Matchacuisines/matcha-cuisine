"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  UserRound,
  Leaf,
  ChevronDown,
} from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span className="announcement-sparkle" aria-hidden="true">
          ✧
        </span>
        A little matcha magic is waiting for you
        <span className="announcement-sparkle" aria-hidden="true">
          ✧
        </span>
      </div>

      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Matcha Cuisine home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon" aria-hidden="true">
            <Leaf size={21} strokeWidth={1.7} />
          </span>
          <span className="brand-name">matcha cuisine</span>
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <Link
              href={link.href}
              className="navigation-link"
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/account" className="header-action">
            <UserRound size={19} strokeWidth={1.7} aria-hidden="true" />
            <span>Account</span>
          </Link>

          <Link href="/cart" className="header-action cart-action">
            <ShoppingBag size={19} strokeWidth={1.7} aria-hidden="true" />
            <span>Cart</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <ChevronDown
              size={16}
              className={menuOpen ? "chevron-open" : ""}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigationLinks.map((link) => (
            <Link
              href={link.href}
              className="mobile-navigation-link"
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}