import VoteColumn from "./VoteColumn";
import { threadExample } from "../lib/content";

// A thread that already ranks, built in HTML: the post, then two comments with
// the thin vertical line Reddit draws for replies. The commenters are all
// u/anon. A real screenshot replaces it through SCREENSHOTS.thread in config.js.
export default function ThreadMock() {
  const { thread, subreddit } = threadExample;
  return (
    <div className="thread-mock" aria-hidden="true">
      <div className="tm-post">
        <VoteColumn value={thread.votes} />
        <div>
          <span className="meta-row">
            <span className="sub-pill">{subreddit}</span> · Posted by {thread.author} ·{" "}
            {thread.age}
          </span>
          <h3>{thread.title}</h3>
        </div>
      </div>
      <ul className="tm-comments">
        {thread.comments.map((comment) => (
          <li key={comment.text}>
            <span className="meta-row">u/anon · {comment.points} points</span>
            <p>{comment.text}</p>
            {comment.replies && (
              <ul className="tm-replies">
                {comment.replies.map((reply) => (
                  <li key={reply.text}>
                    <span className="meta-row">u/anon · {reply.points} points</span>
                    <p>{reply.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
