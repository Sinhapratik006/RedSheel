import { MARK_BLADES, MARK_PATH, MARK_RADIUS, MARK_TILE } from "../lib/brandMark";

// The mark beside the wordmark. The wordmark is live text in the heading font, so
// it takes the text colour of wherever it sits: brown on cream, cream in dark mode
// and in the footer. The link around it carries the accessible name.
export default function Logo() {
  return (
    <span className="brand-lockup" aria-hidden="true">
      <svg className="brand-mark" viewBox="0 0 400 400" focusable="false">
        <rect width="400" height="400" rx={MARK_RADIUS} fill={MARK_TILE} />
        <path d={MARK_PATH} fill={MARK_BLADES} />
      </svg>
      <span className="brand-word">Redsheel</span>
    </span>
  );
}
