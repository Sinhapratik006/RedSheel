import { problem, threadExample } from "../lib/content";
import { SCREENSHOTS } from "../config";
import Eyebrow from "./Eyebrow";
import { Parallax } from "./Motion";
import ThreadMock from "./ThreadMock";

// Block 4. The page opens on the reader's problem, in their own words. Each
// card reads like a comment someone posted, and the thread beside them is the
// kind of thread they are describing. A real screenshot (SCREENSHOTS.thread in
// config.js) replaces the HTML thread when one exists.
export default function ProblemBlock() {
  return (
    <section className="section problem" id="problem">
      <div className="container">
        <div className="section-heading">
          <Eyebrow number={problem.number}>{problem.eyebrow}</Eyebrow>
          <Parallax className="heading-depth" distance={30}>
            <h2>{problem.title}</h2>
          </Parallax>
        </div>
        <div className="problem-layout">
          <div className="problem-main">
            <ul className="problem-grid">
              {problem.cards.map((card) => (
                <li key={card} className="problem-card">
                  <span className="vote-arrows" aria-hidden="true" />
                  <p>{card}</p>
                </li>
              ))}
            </ul>
            <p className="problem-line">{problem.line}</p>
          </div>
          <Parallax className="problem-shot" distance={28}>
            <figure className="shot thread-figure">
              {SCREENSHOTS.thread ? (
                <img src={SCREENSHOTS.thread} alt="A Reddit thread that ranks for the category" width="1200" height="800" loading="lazy" />
              ) : (
                <ThreadMock />
              )}
              <figcaption className="meta-row">
                <span className="sub-pill">{threadExample.subreddit}</span> · {threadExample.caption}
              </figcaption>
            </figure>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
