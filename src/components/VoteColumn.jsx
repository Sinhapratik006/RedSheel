// A Reddit-style vote column: up arrow, a number, down arrow. Decorative.
export default function VoteColumn({ value }) {
  return (
    <span className="vote-col" aria-hidden="true">
      <i className="vote-up" />
      <b>{value}</b>
      <i className="vote-down" />
    </span>
  );
}
