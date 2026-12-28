import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const INK = "#0C0C0E";
const BONE = "#EFEBE3";
const SIGNAL = "#FF4F1A";
const COBALT = "#3D3BFF";
const BUTTER = "#FFD23F";

const TONES = {
  ink: { bg: INK, fg: BONE, accent: SIGNAL },
  signal: { bg: SIGNAL, fg: INK, accent: BONE },
  cobalt: { bg: COBALT, fg: BONE, accent: BUTTER },
  bone: { bg: BONE, fg: INK, accent: SIGNAL },
  butter: { bg: BUTTER, fg: INK, accent: COBALT },
} as const;

/**
 * Archivo ExtraBold, condensed, subset to the card's text. Fetched at build
 * time from Google Fonts; if that fails the card falls back to the default face.
 */
async function loadDisplayFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62.5,800&text=${encodeURIComponent(text)}`)
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Direction A social card: a colour block, the mark, a huge condensed
 * uppercase title with its last line in the accent, and a one-line footer.
 */
export async function ogCard({
  lines,
  footer,
  tone = "ink",
}: {
  /** Title lines, uppercase; the last one is set in the accent colour. */
  lines: string[];
  footer: string;
  tone?: keyof typeof TONES;
}) {
  const t = TONES[tone];
  const font = await loadDisplayFont([...lines, "SKILLMATCH", footer.toUpperCase()].join(""));
  const size = lines.length > 2 ? 132 : 168;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: t.bg,
          color: t.fg,
          padding: "56px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="60" height="60" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill={tone === "ink" ? BONE : INK} />
            <path d="M8.5 16.5 L13.5 21.5" stroke={tone === "ink" ? INK : BONE} strokeWidth="3.6" strokeLinecap="square" fill="none" />
            <path d="M15.8 19.2 L24 11" stroke={SIGNAL} strokeWidth="3.6" strokeLinecap="square" fill="none" />
          </svg>
          <div style={{ display: "flex", fontFamily: font ? "Archivo" : undefined, fontSize: 44, letterSpacing: -1 }}>
            SKILL<span style={{ color: tone === "signal" ? INK : SIGNAL }}>MATCH</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: font ? "Archivo" : undefined, fontWeight: 800 }}>
          {lines.map((l, i) => (
            <div
              key={l}
              style={{ display: "flex", fontSize: size, lineHeight: 0.84, letterSpacing: -4, color: i === lines.length - 1 ? t.accent : t.fg }}
            >
              {l}
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 36, fontSize: 30, letterSpacing: 0.5 }}>{footer.toUpperCase()}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: font ? [{ name: "Archivo", data: font, weight: 800, style: "normal" }] : [] }
  );
}
