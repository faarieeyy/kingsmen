"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

const navItems = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about-us" },
  { label: "Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [heroDone, setHeroDone] = useState(!isHomePage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (isHomePage) {
        // Hero section begins revealing at ~74% of the scrollable hero track
        const scrollableFactor = window.innerWidth <= 768 ? 2.0 : 3.4;
        const heroRevealY = window.innerHeight * scrollableFactor * 0.74;
        setHeroDone(window.scrollY >= heroRevealY);
      } else {
        setHeroDone(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomePage]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const showNavbar = !isHomePage || heroDone;

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
        showNavbar ? styles.visible : styles.hidden
      }`}
    >
      <div className={styles.pill}>
        <div className={styles.leftGroup}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <span>KINGSMEN</span>
          </Link>

          <span className={styles.divider} aria-hidden="true" />

          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={styles.rightGroup}>
          <Link href="/security-audit-bangalore" className={styles.ctaBtn}>
            Get Started
          </Link>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className={styles.mobileMenu} aria-label="Mobile navigation">
          <Link href="/" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/security-audit-bangalore"
            className={styles.mobileCta}
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Started — Free Site Audit
          </Link>
        </nav>
      )}
    </header>
  );
}
