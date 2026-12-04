import VoteColumn from "./VoteColumn";
import { feedPosts } from "../lib/content";

// The shared dashboard, shown as a Reddit feed instead of a table. Each row is
// a post with its status tag. The posts are invented and generic.
export default function FeedMock() {
  return (
    <div className="feed-mock" aria-hidden="true">
      <span className="meta-row feed-label">YOUR POSTS · LIVE UPDATES IN SLACK</span>
      {feedPosts.map((post) => (
        <div className="feed-row" key={post.title}>
          <VoteColumn value={post.votes} />
          <div>
            <span className="meta-row">
              <span className="sub-pill">{post.sub}</span> · {post.age}
            </span>
            <strong>{post.title}</strong>
          </div>
          <span className={`status-tag ${post.status === "Live" ? "is-live" : ""}`}>
            {post.status}
          </span>
        </div>
      ))}
    </div>
  );
}
