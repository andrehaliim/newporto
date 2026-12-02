import type { Metadata } from "next";
import "./globals.css";
import { AUTHOR, SITE_NAME, SITE_URL } from "@/lib/site";

// No canonical here: it would be inherited by the client-rendered project
// pages, which cannot override metadata, and point them all at the home page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Andre Haliim — Software Engineer",
  description: "Andre Haliim's Software Engineer Portfolio.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  openGraph: {
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Runs while the HTML is parsed, so the saved (or system) theme is on <html>
// before the first paint. ThemeToggle writes the same "theme" key.
// It also skips the hero intro when HeroIntro already played it this session.
const themeScript = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);try{if(sessionStorage.getItem("hero-intro"))d.setAttribute("data-intro","done")}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
