"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "light" | "dark";

// The theme lives on <html data-theme>, set before paint by the inline script
// in layout.tsx. Reading it from there keeps every toggle on the page in sync.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

// The server can't know the visitor's theme, so it renders a placeholder.
function getServerSnapshot(): Theme | null {
  return null;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (theme === null) {
    // Same size as the button, so nothing shifts once the theme is known
    return <div className="h-8 w-8 rounded-lg border border-border" />;
  }

  const isDark = theme === "dark";

  const toggleTheme = () => {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage is blocked (e.g. private mode): the theme still switches for
      // this page view, it just won't be remembered on the next visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex h-8 w-8 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-border text-text-muted transition-colors duration-200 hover:bg-surface-soft hover:text-text"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {/* The icon shows the theme you'd switch to */}
      <span
        className={`absolute transition-all duration-500 ease-out ${
          isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
        }`}
      >
        <Sun size={16} />
      </span>
      <span
        className={`absolute transition-all duration-500 ease-out ${
          isDark ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      >
        <Moon size={16} />
      </span>
    </button>
  );
}
