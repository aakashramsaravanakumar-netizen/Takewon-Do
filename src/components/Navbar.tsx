"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Shield, LayoutDashboard, LogOut, UserPlus, LogIn } from "lucide-react";
import { NtfLogo } from "./NtfLogo";

interface SessionUser {
  id: string;
  memberId: string;
  fullName: string;
  role: "member" | "admin";
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.user) {
          setUser(data.user);
        } else if (active) {
          setUser(null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  const navLinks = [
    { href: "/#disciplines", label: "Disciplines" },
    { href: "/#about", label: "About & Oath" },
    { href: "/#leadership", label: "Leadership" },
    { href: "/#events", label: "Championships" },
    { href: "/#programs", label: "Programs" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111827]/95 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-[#111827] border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <NtfLogo
            size={48}
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div>
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-white block leading-none">
              NATIONAL TAEKWON-DO
            </span>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#2A9D8F] uppercase block mt-0.5">
              Federation • ITF UK MO#466
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D62839] hover:after:w-full after:transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#111827] hover:bg-amber-300 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  Admin Panel
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#1A6B5C] text-white hover:bg-[#2A9D8F] transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                Portal ({user.memberId})
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Member Login
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#D62839] text-white hover:bg-[#E63946] shadow-md shadow-[#D62839]/30 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                Join / Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-gray-200 hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111827] border-t border-white/10 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-gray-200 hover:text-[#2A9D8F]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-2.5 rounded-lg bg-[#1A6B5C] text-white font-semibold text-sm"
                >
                  Member Dashboard ({user.memberId})
                </Link>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center py-2.5 rounded-lg bg-[#D4AF37] text-[#111827] font-bold text-sm"
                  >
                    Admin Management UI
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-center py-2.5 rounded-lg border border-white/20 text-gray-300 font-medium text-sm cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-2.5 rounded-lg border border-white/25 text-white font-semibold text-sm"
                >
                  Member Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-2.5 rounded-lg bg-[#D62839] text-white font-semibold text-sm"
                >
                  Join / Register Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
