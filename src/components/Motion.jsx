"use client";
import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Eyebrow from "./Eyebrow";

// One shared preference source keeps every effect in sync, including live changes.
const motionQueries = [
  "(prefers-reduced-motion: reduce)",
  "(min-width: 901px) and (min-height: 650px)",
];
function subscribeMotion(callback) {
  const queries = motionQueries.map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", callback));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", callback));
}
function getMotionScale() {
  if (window.matchMedia(motionQueries[0]).matches) return 0;
  return window.matchMedia(motionQueries[1]).matches ? 1 : 0.2;
}
export function useMotionScale() {
  return useSyncExternalStore(subscribeMotion, getMotionScale, () => 0);
}

// The anchor never transforms, so measuring progress cannot feed back into motion.
export function Parallax({
  children,
  className = "",
  distance = 60,
  horizontal = 0,
  turn = 0,
  zoom = 0,
  origin = "center",
}) {
  const ref = useRef(null);
  const strength = useMotionScale();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });
  const y = useTransform(
    progress,
    [0, 1],
    [distance * strength, -distance * strength],
  );
  const x = useTransform(
    progress,
    [0, 1],
    [-horizontal * strength, horizontal * strength],
  );
  const rotate = useTransform(
    progress,
    [0, 1],
    [-turn * strength, turn * strength],
  );
  const scale = useTransform(
    progress,
    [0, 1],
    [1 - zoom * strength, 1 + zoom * strength],
  );
  return (
    <div ref={ref} className={`parallax-anchor ${className}`}>
      <motion.div
        className="depth-layer"
        style={{ x, y, rotate, scale, transformOrigin: origin }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function SectionTitle({ number, label, children, description }) {
  return (
    <div className="section-heading">
      <Eyebrow number={number}>{label}</Eyebrow>
      <Parallax className="heading-depth" distance={30}>
        <h2>{children}</h2>
        {description && <p className="section-description">{description}</p>}
      </Parallax>
    </div>
  );
}
