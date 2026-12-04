"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { useMotionScale } from "./Motion";

// Counts a figure up when it scrolls into view. Text without a leading number
// and reduced-motion users get the final value straight away.
function CountUp({ value }) {
  const ref = useRef(null);
  const strength = useMotionScale();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [shown, setShown] = useState(null);
  const started = useRef(false);

  useEffect(() => {
    // Run once. Re-running on every render is what made the number flicker.
    if (started.current || !inView || strength === 0) return;
    const match = value.match(/^(\d[\d,]*)(.*)$/);
    if (!match) return;
    started.current = true;
    const target = Number(match[1].replace(/,/g, ""));
    const start = performance.now();
    const duration = 1100;
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, strength, value]);

  const match = value.match(/^(\d[\d,]*)(.*)$/);
  if (!match || shown === null) {
    return <strong ref={ref}>{value}</strong>;
  }
  const text = match[1].includes(",") ? shown.toLocaleString("en-US") : String(shown);
  return (
    <strong ref={ref}>
      {text}
      {match[2]}
    </strong>
  );
}

// "more than 75,000" keeps its words, set small above the number.
function StatValue({ value }) {
  const prefixed = value.match(/^(more than )(.+)$/);
  if (!prefixed) return <CountUp value={value} />;
  return (
    <span className="karma-prefixed">
      <small className="karma-prefix">{prefixed[1]}</small>
      <CountUp value={prefixed[2]} />
    </span>
  );
}

// Karma-style stat cards: tight number, arrow beside it, small label under it.
// A soft spotlight follows the pointer. `strip` sets them in one thin row, with
// no card padding, for the proof band and the top of the comparison.
export default function StatCards({ stats, strip = false }) {
  function move(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }
  return (
    <ul
      className={`karma-stats ${strip ? `karma-stats-strip karma-stats-n${stats.length}` : ""}`}
      style={strip ? { "--cols": stats.length } : undefined}
    >
      {stats.map((stat) => (
        <li key={stat.value}>
          <Link
            href={stat.source ? `/sources#${stat.source}` : "/sources"}
            onPointerMove={move}
            aria-label={`${stat.value} ${stat.label}. See the source.`}
          >
            <span className="karma-number">
              <span className="vote-arrows" aria-hidden="true" />
              <StatValue value={stat.value} />
            </span>
            <span className="karma-label">{stat.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
