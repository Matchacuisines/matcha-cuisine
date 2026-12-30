
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  ShoppingBag,
  UserRound,
  Leaf,
  ChevronDown,
} from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import "./site-header.css";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);

  const currentPage =
    navigationLinks.find(
      (link) =>
        pathname === link.href ||
        (link.href !== "/" && pathname.startsWith(`${link.href}/`))
    )?.label ?? "Menu";

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setUser(session?.user ?? null);
      setAuthLoaded(true);
    });

    void supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return;

      if (!error) {
        setUser(data.user);
      }

      setAuthLoaded(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const metadata = user?.user_metadata;
  const displayName =
    metadata?.global_name ||
    metadata?.full_name ||
    metadata?.name ||
    user?.email?.split("@")[0] ||
    "My account";

  const avatarUrl =
    metadata?.avatar_url ||
    metadata?.picture ||
    null;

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
          <Link
            href="/account"
            className="header-action header-account-action"
            aria-label={
              authLoaded
                ? user
                  ? `Account for ${displayName}`
                  : "Sign in to your account"
                : "Account"
            }
            onClick={() => setMenuOpen(false)}
          >
            {user && avatarUrl ? (
              <img
                className="header-account-avatar"
                src={avatarUrl}
                alt=""
                referrerPolicy="no-referrer"
              />
            ) : (
              <UserRound
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            )}

            <span>
              {authLoaded && user ? displayName : "Account"}
            </span>
          </Link>

          <Link href="/cart" className="header-action cart-action">
            <ShoppingBag
              size={19}
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <span>Cart</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-button"
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : currentPage}</span>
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
