/* eslint-disable react-hooks/static-components */
/* eslint-disable react-hooks/set-state-in-effect */
// app/admin/layout.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";
import {
  FiGrid,
  FiMail,
  FiShield,
  FiFolder,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";

const NAV_LINKS = [
  { href: "/admin", label: "Vue d'ensemble", icon: FiGrid },
  { href: "/admin/messages", label: "Messages", icon: FiMail },
  { href: "/admin/certifications", label: "Certifications", icon: FiShield },
  { href: "/admin/projects", label: "Réalisations", icon: FiFolder },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollYRef = useRef(0);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  // Close the mobile drawer whenever the route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // iOS-safe scroll lock while the mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollYRef.current);
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const getLinkClass = (path: string) => {
    const base =
      "flex items-center gap-3 px-4 py-3 text-xs uppercase font-medium tracking-wider transition-colors";
    const active = "bg-white/5 text-[#ff1111] border-l-2 border-[#ff1111]";
    const inactive =
      "text-white/50 hover:text-white hover:bg-white/[0.02] border-l-2 border-transparent";
    return `${base} ${pathname === path ? active : inactive}`;
  };

  const SidebarNav = () => (
    <nav className="space-y-1">
      {NAV_LINKS.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} className={getLinkClass(href)}>
          <Icon className="w-4 h-4 flex-shrink-0" />
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#08090a] text-white md:flex">
      {/* Mobile top bar */}
      <header
        className="md:hidden fixed top-0 inset-x-0 z-40 bg-[#0c0d0e] border-b border-white/5 flex items-center justify-between px-5 py-4"
        style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
      >
        <Link href="/" className="text-base font-black tracking-tighter text-white">
          CORE<span className="text-[#ff1111]">.ROOT</span>
        </Link>
        <button
          onClick={() => setIsMenuOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={isMenuOpen}
          className="w-11 h-11 -mr-2 flex items-center justify-center text-white/70"
        >
          <FiMenu className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[80%] bg-[#0c0d0e] border-r border-white/5 flex flex-col justify-between
            transition-transform duration-300 ease-out
            ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
          `}
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          <div className="p-6 space-y-8">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-lg font-black tracking-tighter text-white">
                CORE<span className="text-[#ff1111]">.ROOT</span>
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Fermer le menu"
                className="w-9 h-9 flex items-center justify-center text-white/50"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <SidebarNav />
          </div>
          <div className="p-6 border-t border-white/5">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 text-[10px] tracking-widest uppercase text-white/30 hover:text-[#ff1111] transition-colors font-mono"
            >
              <FiLogOut className="w-3.5 h-3.5" /> kill_session
            </button>
          </div>
        </aside>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 border-r border-white/5 bg-[#0c0d0e] flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          <Link href="/" className="text-lg font-black tracking-tighter text-white block">
            CORE<span className="text-[#ff1111]">.ROOT</span>
          </Link>
          <SidebarNav />
        </div>
        <div className="p-6 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-[10px] tracking-widest uppercase text-white/30 hover:text-[#ff1111] transition-colors font-mono"
          >
            <FiLogOut className="w-3.5 h-3.5" /> kill_session
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-grow p-5 sm:p-6 md:p-10 pt-24 md:pt-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}