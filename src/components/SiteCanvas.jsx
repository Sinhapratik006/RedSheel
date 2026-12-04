"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function SiteCanvas({ children }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.IntersectionObserver) return;
    const animations = [];
    // Items inside the same parent enter one after another.
    const delays = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // Content stays visible without JavaScript; motion starts only on entry.
          if (entry.boundingClientRect.top > 100) {
            const parent = entry.target.parentElement;
            const turn = delays.get(parent) || 0;
            delays.set(parent, turn + 1);
            setTimeout(() => delays.set(parent, 0), 400);
            animations.push(
              entry.target.animate(
                [
                  { opacity: 0, transform: "translateY(28px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 800,
                  delay: Math.min(turn, 5) * 90,
                  fill: "backwards",
                  easing: "cubic-bezier(.22,1,.36,1)",
                },
              ),
            );
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    ref.current
      ?.querySelectorAll(
        ".faq-list, .karma-stats li, .thread-timeline li, .why-callout, .why-rows li, .fit-grid > div, .sources-list li, .shot, .engagement-closing, .why-lead, .problem-card, .problem-line, .compare-col, .compare-line, .service-post, .tm-frame, .founder-copy p, .founder-links",
      )
      .forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [reduced]);
  return (
    <main ref={ref} id="main-content" className="site-canvas">
      {children}
    </main>
  );
}
