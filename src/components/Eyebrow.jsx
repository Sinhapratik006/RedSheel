// A section label such as "04 / THE PROBLEM". The number and the words share one
// text string, so every label reads with the slash on the page and in text
// extracts. Labels without a number (the hero, the sub-pages) render as before.
export default function Eyebrow({ number, dot = false, children }) {
  return (
    <div className="eyebrow">
      {dot && <i className="status-dot" aria-hidden="true" />}
      <span>
        {number && <b className="eyebrow-number">{number}</b>}
        {number ? ` / ${children}` : children}
      </span>
    </div>
  );
}
