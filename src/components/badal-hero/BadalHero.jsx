"use client"; // needed for Next.js App Router. Remove this line for Vite / CRA.
import { useEffect, useRef, useState } from "react";
import "./badal-hero.css";
import markup from "./heroMarkup";
import { initHero } from "./initHero";

function readSiteTheme(fallback) {
  const el = document.documentElement;
  const t = el.getAttribute("data-theme");
  if (t === "dark") return "light";
  if (t === "light") return "dark";
  if (el.classList.contains("light")) return "light";
  if (el.classList.contains("dark")) return "dark";
  return fallback;
}

/**
 * Props
 *  showNav      - show the hero's own top bar (logo / toggle / menu). Set false if your site already has a navbar.
 *  syncSite     - follow and control your site's theme via <html data-theme="dark|light">. Set false to keep hero theme separate.
 *  defaultTheme - "dark" (default design) or "light" (mint design)
 */
export default function BadalHero({ showNav = true, syncSite = true, defaultTheme = "dark" }) {
  const ref = useRef(null);
  const api = useRef(null);
  const [theme, setTheme] = useState(() => (syncSite ? readSiteTheme(defaultTheme) : defaultTheme));
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    api.current = initHero(ref.current, {
      toggle: () => {
        const next = themeRef.current === "light" ? "dark" : "light";
        setTheme(next);
        if (syncSite) document.documentElement.setAttribute("data-theme", next);
      },
    });
    let mo;
    if (syncSite) {
      setTheme(readSiteTheme(defaultTheme));
      mo = new MutationObserver(() => setTheme(readSiteTheme(defaultTheme)));
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    }
    return () => { api.current && api.current.destroy(); mo && mo.disconnect(); };
  }, [syncSite, defaultTheme]);

  useEffect(() => { api.current && api.current.recolor(); }, [theme]);

  return (
    <div
      ref={ref}
      className="bi-hero"
      data-theme={theme}
      data-nav={showNav ? "on" : "off"}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
