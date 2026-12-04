import { ImageResponse } from "next/og";
import { MARK_BLADES, MARK_PATH, MARK_RADIUS, MARK_TILE } from "./brandMark";

export const ogSize = { width: 1200, height: 630 };

// Plain branded card: cream paper, the logo, dark text, coral accent line.
export function ogImage(title, subtitle) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5efe4",
          color: "#241913",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34 }}>
          <svg width="48" height="48" viewBox="0 0 400 400">
            <rect width="400" height="400" rx={MARK_RADIUS} fill={MARK_TILE} />
            <path d={MARK_PATH} fill={MARK_BLADES} />
          </svg>
          Redsheel
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#6e5f53" }}>{subtitle}</div>
        </div>
        <div style={{ height: 6, width: 160, background: "#f34451" }} />
      </div>
    ),
    ogSize,
  );
}
