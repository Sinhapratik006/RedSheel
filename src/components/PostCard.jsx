import VoteColumn from "./VoteColumn";

// A post card: vote column on the left, r/ pill and age on top, title, comment
// count. The content is invented and generic. It is decoration, so it is hidden
// from screen readers by the parent.
export default function PostCard({ sub, title, votes, comments, age, note }) {
  return (
    <article className="post-card">
      <VoteColumn value={votes} />
      <div className="post-main">
        <span className="meta-row">
          <span className="sub-pill">{sub}</span> · {age}
        </span>
        <h3>{title}</h3>
        <span className="meta-row">{comments}</span>
        {note && <span className="post-note">{note}</span>}
      </div>
    </article>
  );
}
