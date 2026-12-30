import { ImageResponse } from "next/og";

export const alt = "Nancy Thadhani, Full-Stack Developer and AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#faf8f4",
          color: "#1b1c1e",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#3f6284" }}>Nancy Thadhani</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1, letterSpacing: -3 }}>
          Building software that solves real problems.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#5d6066" }}>
          Full-Stack Developer and AI Engineer
        </div>
      </div>
    ),
    size,
  );
}