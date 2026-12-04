"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { engagement } from "../lib/content";
import Eyebrow from "./Eyebrow";
import { Parallax, useMotionScale } from "./Motion";
import FeedMock from "./FeedMock";

// The three steps read as a Reddit thread: a hairline down the left, with each
// step on it. The red line draws as you scroll. The monthly AI audit is the one
// deliverable that sounds like a product, so it gets a framed card.
export default function Engagement() {
  const listRef = useRef(null);
  const strength = useMotionScale();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const draw = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });
  return (
    <section className="section engagement" id="how-it-works">
      <div className="container">
        <div className="section-heading">
          <Eyebrow number={engagement.number}>{engagement.eyebrow}</Eyebrow>
          <Parallax className="heading-depth" distance={30}>
            <h2>{engagement.title}</h2>
          </Parallax>
        </div>
        <div className="engagement-layout">
          <div className="thread-wrap" ref={listRef}>
            <motion.i
              className="thread-draw"
              aria-hidden="true"
              style={{ scaleY: strength ? draw : 1 }}
            />
            <ol className="thread-timeline">
              {engagement.lines.map((line, index) => (
                <li key={line.text.slice(0, 24)}>
                  {line.feature ? (
                    <div className="feature-box">
                      <span className="meta-row">
                        0{index + 1} · {line.label}
                      </span>
                      <p>{line.text}</p>
                    </div>
                  ) : (
                    <>
                      <span className="meta-row">0{index + 1}</span>
                      <p>{line.text}</p>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <Parallax className="engagement-shot" distance={40}>
            <FeedMock />
          </Parallax>
        </div>
        <div className="engagement-closing">
          <p>{engagement.closing}</p>
          <Link className="button button-primary" href="/contact">
            Book a call <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
