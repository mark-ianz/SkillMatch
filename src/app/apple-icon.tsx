import { ImageResponse } from "next/og";
import { ARROW, DOT, SMALL_BOX, TURN } from "@/components/global/brand/mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** App icon: the two arrows and their dot on ink. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0C0C0E" }}>
        <svg width="144" height="144" viewBox={SMALL_BOX}>
          <path d={ARROW} fill="#EFEBE3" />
          <path d={ARROW} fill="#FF4F1A" transform={TURN} />
          <circle {...DOT} fill="#FFD23F" />
        </svg>
      </div>
    ),
    size
  );
}
