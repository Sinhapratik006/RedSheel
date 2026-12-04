import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Parallax } from "./Motion";
import Eyebrow from "./Eyebrow";
import { EMAIL } from "../config";
import { finalCta } from "../lib/content";

// The homepage passes `numbered` so the label reads "10 / BOOK A CALL". The
// sub-pages keep the plain label.
export default function ClosingCTA({ numbered = false }) {
  return (
    <section className="closing-cta">
      <Parallax className="closing-lines-depth" distance={55} horizontal={24} turn={7}>
        <svg viewBox="0 0 800 800" fill="none" aria-hidden="true">
          <path d="M68 387C32 197 187 59 374 75c194 17 348 190 336 368-11 173-171 289-350 269C185 694 80 543 98 393c15-129 132-221 259-199 133 23 220 126 206 233-14 105-114 172-216 154-90-16-151-92-143-165 8-72 79-121 145-107 62 13 99 60 94 108" stroke="currentColor" strokeWidth="2" />
          <path d="M78 112C327-38 655 76 744 344M65 593c108 191 342 252 538 132" stroke="currentColor" strokeWidth="1" strokeDasharray="5 10" />
        </svg>
      </Parallax>
      <div className="container">
        <Eyebrow number={numbered ? finalCta.number : undefined} dot>
          BOOK A CALL
        </Eyebrow>
        <div className="closing-grid">
          <Parallax
            className="closing-title-depth"
            distance={65}
            horizontal={-22}
          >
            <h2>{finalCta.title}</h2>
          </Parallax>
          <div>
            <Parallax distance={65} turn={12}>
              <Link
                className="cta-circle"
                href="/contact"
                aria-label="Book a call"
              >
                <ArrowUpRight strokeWidth={1} />
                <span>BOOK A CALL</span>
              </Link>
            </Parallax>
            <div className="closing-copy">
              {finalCta.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
        <div className="closing-bottom">
          <span>{finalCta.small}</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </section>
  );
}
