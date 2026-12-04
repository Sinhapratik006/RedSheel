import { Parallax } from "./Motion";
import PostCard from "./PostCard";
import VoteColumn from "./VoteColumn";
import { heroPosts, services } from "../lib/content";

// The picture beside a page intro, built from post cards. /services shows its
// four services as rows in a thread. /contact shows a small stack of threads.
// Each card drifts at its own speed, so the panel keeps the depth the old
// paper renders gave these pages.
export default function IntroPanel({ kind }) {
  if (kind === "services") {
    return (
      <div className="intro-stage" aria-hidden="true">
        {services.map((service, index) => (
          <Parallax
            key={service.title}
            className={`intro-slot intro-slot-s${index}`}
            distance={10 + index * 5}
          >
            <div className="intro-row">
              <VoteColumn value={`0${index + 1}`} />
              <strong>{service.title}</strong>
            </div>
          </Parallax>
        ))}
      </div>
    );
  }
  return (
    <div className="intro-stage" aria-hidden="true">
      {heroPosts.map((post, index) => (
        <Parallax
          key={post.title}
          className={`intro-slot intro-slot-c${index}`}
          distance={10 + index * 6}
        >
          <PostCard {...post} note={undefined} />
        </Parallax>
      ))}
    </div>
  );
}
