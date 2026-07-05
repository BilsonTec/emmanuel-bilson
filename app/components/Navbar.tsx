// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";

const SECTIONS = ["home", "about","services", "certifications", "projects", "contact"];

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Store scroll position while the mobile menu is open (iOS loses it otherwise)
  const scrollYRef = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // --- Scrolled state (for the glass background) -----------------------
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // --- Active section via IntersectionObserver --------------------------
  // Far cheaper than recomputing on every scroll tick, and doesn't jank on
  // Safari's momentum scrolling.
  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of the viewport that's visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- Body scroll lock, iOS-Safari safe ---------------------------------
  useEffect(() => {
    if (isMenuOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      // Prevents the background page from rubber-banding under the overlay
      document.documentElement.style.overscrollBehavior = "none";
      firstLinkRef.current?.focus();
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
      window.scrollTo(0, scrollYRef.current);
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.documentElement.style.overscrollBehavior = "";
    };
  }, [isMenuOpen]);

  // --- Close on Escape, trap focus loosely -------------------------------
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav
          className={`
            w-full transition-all duration-500 ease-out
            ${isScrolled ? "border-b border-white/[0.04]" : "border-b border-transparent"}
          `}
        >
          {/* Glass background — inline styles because Tailwind has no
              utility that reliably emits -webkit-backdrop-filter, and
              Safari ignores unprefixed backdrop-filter entirely. */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          />

          <div className="relative px-5 sm:px-8 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex-shrink-0" onClick={closeMenu}>
              <span className="text-xl sm:text-2xl font-black tracking-tighter">
                <span className="text-white/90">BIL</span>
                <span className="text-[#ff1111] transition-colors duration-300 group-hover:text-[#ff4444]">
                  SON
                </span>
                <span className="text-[#ff1111] text-lg sm:text-xl align-super ml-px">.</span>
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const section = link.href.replace("#", "");
                const isActive = activeSection === section;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`
                      relative px-4 py-1.5 text-xs font-medium tracking-[0.2em]
                      transition-colors duration-300 ease-out
                      motion-reduce:transition-none
                      ${isActive ? "text-white" : "text-white/40 hover:text-white/80"}
                    `}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={`
                        absolute bottom-0 left-1/2 -translate-x-1/2 h-1 rounded-full bg-[#ff1111]
                        transition-all duration-300 ease-out motion-reduce:transition-none
                        ${isActive ? "w-1 opacity-100" : "w-0 opacity-0"}
                      `}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Burger Icon — 44x44pt touch target (Apple HIG minimum) */}
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="md:hidden relative w-11 h-11 -mr-1 flex items-center justify-center"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" className="transition-all duration-500 motion-reduce:transition-none">
                <line
                  x1="2" y1="5" x2="20" y2="5"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{
                    transition: "transform 0.3s ease",
                    transform: isMenuOpen ? "rotate(45deg) translate(3px, 3px)" : "rotate(0)",
                    transformOrigin: "2px 5px",
                  }}
                />
                <line
                  x1="2" y1="11" x2="20" y2="11"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{ transition: "opacity 0.3s ease", opacity: isMenuOpen ? 0 : 1 }}
                />
                <line
                  x1="2" y1="17" x2="20" y2="17"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{
                    transition: "transform 0.3s ease",
                    transform: isMenuOpen ? "rotate(-45deg) translate(3px, -3px)" : "rotate(0)",
                    transformOrigin: "2px 17px",
                  }}
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        className={`
          fixed inset-0 z-40 md:hidden
          transition-opacity duration-400 ease-out motion-reduce:transition-none
          ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        style={{ touchAction: isMenuOpen ? "none" : "auto" }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
          onClick={closeMenu}
        />

        {/* Navigation */}
        <nav
          className="relative h-full flex flex-col items-center justify-center"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          <div className="space-y-2">
            {navLinks.map((link, index) => {
              const section = link.href.replace("#", "");
              const isActive = activeSection === section;

              return (
                <Link
                  key={link.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "true" : undefined}
                  className={`
                    block text-center py-3 px-12 transition-all duration-400 ease-out
                    motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100
                    ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}
                  `}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 80}ms` : "0ms",
                    WebkitTapHighlightColor: "transparent",
                  }}
                >
                  <span
                    className={`
                      text-2xl font-light tracking-[0.3em] transition-colors duration-300
                      ${isActive ? "text-[#ff1111]" : "text-white/50"}
                    `}
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="block mx-auto mt-1 w-1.5 h-1.5 rounded-full bg-[#ff1111]" />
                  )}
                </Link>
              );
            })}
          </div>

          <div
            className={`
              mt-12 w-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent
              transition-opacity duration-500 delay-400
              ${isMenuOpen ? "opacity-100" : "opacity-0"}
            `}
          />
        </nav>
      </div>
    </>
  );
};

export default Navbar;