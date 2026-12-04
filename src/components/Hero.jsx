"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMotionScale } from "./Motion";
import PostCard from "./PostCard";
import { hero, heroPosts } from "../lib/content";

export default function Hero() {
  const ref = useRef(null);
  const strength = useMotionScale();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 100 * strength]);
  const copyX = useTransform(scrollYProgress, [0, 1], [0, -60 * strength]);
  // Each post card drifts at its own speed, so the stack separates as you scroll.
  const postY = [
    useTransform(scrollYProgress, [0, 1], [0, -60 * strength]),
    useTransform(scrollYProgress, [0, 1], [0, -150 * strength]),
    useTransform(scrollYProgress, [0, 1], [0, -240 * strength]),
  ];
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.5 * strength]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 32 * strength]);
  const lineDraw = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  return (
    <section ref={ref} className="hero" id="hero">
      <div className="container hero-topline">
        <span className="eyebrow">
          <i className="status-dot" />
          {hero.eyebrow}
        </span>
      </div>
      <div className="container hero-grid">
        <motion.div className="hero-copy" style={{ y: copyY, x: copyX }}>
          <h1>
            We get you into the <em>threads</em> where people make up their minds.
          </h1>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">
              Book a call <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" href="/services">
              What we do <ArrowUpRight size={15} />
            </Link>
          </div>
          <p className="hero-proof">
            <span className="vote-arrows" aria-hidden="true" />
            {hero.proof}
          </p>
        </motion.div>
        <div className="hero-art">
          <motion.svg className="hero-field-lines" viewBox="0 0 600 600" fill="none" aria-hidden="true" style={{ scale: orbitScale, rotate }}>
            <path d="M38 300C70 110 257 35 419 102c164 68 196 275 71 396-128 124-345 68-421-53C-4 331 78 173 230 152c129-17 246 91 221 217-20 103-156 141-235 68-68-62-31-173 59-184" stroke="currentColor" strokeWidth="1" opacity=".55" />
            <motion.path d="M31 380c-31-150 105-304 268-305 158-1 273 101 273 236 0 129-115 230-254 230" stroke="var(--accent)" strokeWidth="1.5" style={{ pathLength: strength ? lineDraw : 1 }} />
            <circle cx="31" cy="380" r="4" fill="var(--accent)" />
            <circle cx="572" cy="311" r="3" fill="var(--accent)" />
          </motion.svg>
          <div className="post-stack" aria-hidden="true">
            {heroPosts.map((post, index) => (
              <motion.div
                key={post.title}
                className={`post-slot post-slot-${index}`}
                style={{ y: postY[index] }}
              >
                <PostCard {...post} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
