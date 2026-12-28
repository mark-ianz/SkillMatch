import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** App icon: the SkillMatch tick mark on ink. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#141B2D" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M8.5 16.5 L13.5 21.5" stroke="#F6F2EA" strokeWidth="3.6" strokeLinecap="square" fill="none" />
          <path d="M15.8 19.2 L24 11" stroke="#E5502E" strokeWidth="3.6" strokeLinecap="square" fill="none" />
        </svg>
      </div>
    ),
    size
  );
}
