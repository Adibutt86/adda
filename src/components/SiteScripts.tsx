"use client";

import { useEffect } from "react";

const SITE = ["/assets/js/main.js"];
const HOME = [
  "/assets/vendor/gsap/gsap.min.js",
  "/assets/vendor/gsap/ScrollTrigger.min.js",
  "/assets/js/home-cinematic.js",
];

// The approved behaviour scripts change the DOM, so they start only after
// React has hydrated the page. Links are plain <a> tags (full page loads),
// so every page starts with a clean DOM, as the scripts expect.
export default function SiteScripts() {
  useEffect(() => {
    const sources = window.location.pathname === "/" ? [...SITE, ...HOME] : SITE;
    for (const src of sources) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.src = src;
      if (src.endsWith("/main.js")) script.type = "module";
      script.async = false; // keep this order
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
