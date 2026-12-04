"use client";
import { useEffect } from "react";

// The browser-tab icon: the Redsheel arrow rises from the bottom of its tile like
// a Reddit upvote, rests, then leaves through the top as the next one arrives.
// Tabs only show still images, so this draws a short loop of frames on a canvas
// and swaps them into the page's icon links. The static icons in src/app stay as
// the fallback for crawlers, for Safari and for anyone who prefers reduced motion.
const TILE = "#241913";
// Same three shapes as src/app/icon.svg. `lag` is how late each one starts, so
// the stem leads and the tip follows.
const SEGMENTS = [
  { color: "#d93240", lag: 0, d: "M160 230H240V290Q240 298 232 298H168Q160 298 160 290Z" },
  { color: "#f34451", lag: 0.05, d: "M137 164H263L287 189Q292 197 283 203H240V220H160V203H117Q108 197 113 189Z" },
  { color: "#ff7b84", lag: 0.1, d: "M149 154L195 106Q200 101 205 106L251 154Z" },
];
const FRAMES = 30;
const FRAME_MS = 90;
const SIZE = 64;
const TRAVEL = 250;

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeIn = (t) => t * t * t;

// Vertical offset of one segment at loop position u (0 to 1): in, rest, out.
function offset(u) {
  if (u < 0.34) return TRAVEL * (1 - easeOut(u / 0.34));
  if (u < 0.7) return 0;
  return -TRAVEL * easeIn((u - 0.7) / 0.3);
}

function drawFrame(ctx, paths, u) {
  const k = SIZE / 400;
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, SIZE, SIZE, 92 * k);
  ctx.clip();
  ctx.fillStyle = TILE;
  ctx.fillRect(0, 0, SIZE, SIZE);
  SEGMENTS.forEach((segment, i) => {
    const local = (u - segment.lag + 1) % 1;
    ctx.save();
    ctx.translate(SIZE / 2, SIZE / 2);
    ctx.scale(1.5 * k, 1.5 * k);
    ctx.translate(-200, -200.5 + offset(local));
    ctx.fillStyle = segment.color;
    ctx.fill(paths[i]);
    ctx.restore();
  });
  ctx.restore();
}

export default function AnimatedFavicon() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx || !ctx.roundRect || typeof Path2D === "undefined") return;
    const paths = SEGMENTS.map((segment) => new Path2D(segment.d));
    const frames = [];
    for (let i = 0; i < FRAMES; i++) {
      drawFrame(ctx, paths, i / FRAMES);
      frames.push(canvas.toDataURL("image/png"));
    }
    let index = 0;
    const timer = setInterval(() => {
      index = (index + 1) % FRAMES;
      document.querySelectorAll('link[rel~="icon"]').forEach((link) => {
        link.type = "image/png";
        link.removeAttribute("sizes");
        link.href = frames[index];
      });
    }, FRAME_MS);
    return () => clearInterval(timer);
  }, []);
  return null;
}
