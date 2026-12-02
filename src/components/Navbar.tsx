"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { BLOG_HREF } from "@/lib/blog-config";
import { profile } from "@/data/portfolio";

// Matches the header's h-16, so the hero button counts as gone once it slides under the bar
const NAVBAR_HEIGHT = 64;

// Section links start with "/" so they also work from the blog pages.
const navItems = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: BLOG_HREF, label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showResume, setShowResume] = useState(false);

  // Shows the navbar Resume button only while the hero's own Resume button is
  // out of view; pages without a hero (the blog) always show it.
  useEffect(() => {
    const heroResume = document.getElementById("hero-resume");
    if (!heroResume) {
      setShowResume(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowResume(!entry.isIntersecting),
      { rootMargin: `-${NAVBAR_HEIGHT}px 0px 0px 0px` },
    );
    observer.observe(heroResume);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-canvas/90 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-5xl px-6 h-full">
        <div className="flex h-full items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo / Brand */}
            <a
              href="/#home"
              className="flex items-center gap-1.5 font-sans text-base font-semibold tracking-tight text-text hover:opacity-80"
            >
              <span>Andre Haliim</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-pink" />
            </a>

            {/* inert while hidden, so it can't be tabbed to or clicked */}
            <a
              href={profile.cvURL}
              target="_blank"
              rel="noopener noreferrer"
              inert={!showResume}
              // text-canvas: white on the deep coral in light mode, near-black on the brighter coral in dark mode
              className={`inline-flex items-center gap-1.5 rounded-[10px] bg-accent-pink px-3 py-1.5 font-sans text-[13px] font-medium text-canvas transition duration-300 hover:bg-accent-pink/90 ${
                showResume ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              Resume <Download size={14} />
            </a>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative py-1 font-sans text-[14px] font-medium text-text-muted hover:text-text transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <ThemeToggle />

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen(!open)}
              className="rounded-lg p-2 text-text-muted hover:bg-surface-soft hover:text-text focus:outline-none md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out border-t border-border bg-canvas/95 backdrop-blur-lg ${open ? "max-h-72 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
      >
        <nav className="flex flex-col px-6 py-3 gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 font-sans text-[14px] font-medium text-text-muted hover:bg-surface-soft hover:text-text transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
