import { ImageResponse } from "next/og";

export const alt = "SkillMatch — OJT matching for QCU students";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card: paper background, mark, wordmark-style title, ledger rule. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6F2EA",
          color: "#141B2D",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#141B2D" />
            <path d="M8.5 16.5 L13.5 21.5" stroke="#F6F2EA" strokeWidth="3.6" strokeLinecap="square" fill="none" />
            <path d="M15.8 19.2 L24 11" stroke="#E5502E" strokeWidth="3.6" strokeLinecap="square" fill="none" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.5 }}>SkillMatch</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, maxWidth: 960 }}>
            Your skills, matched to the right OJT.
          </div>
          <div style={{ display: "flex", marginTop: 40, borderTop: "3px solid #141B2D", paddingTop: 20, fontSize: 28, color: "#565D70" }}>
            OJT board for Quezon City University students and partner companies
          </div>
        </div>
      </div>
    ),
    size
  );
}
