import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The preview card people see when the site is shared on WhatsApp, LinkedIn, X or Slack.
 * Generated at build time in the Ocean Breeze palette. Inner pages use it too.
 */
export const alt = "Full Stackers Mentorship Program — learn tech with someone in your corner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const nm = join(process.cwd(), "node_modules");
  // Instrument Serif italic — the same serif the site uses for its <em> highlights.
  const serif = await readFile(join(nm, "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff"));
  // The plain sans that ships with Next's image generator, so body text stays sans-serif.
  const sans = await readFile(join(nm, "next/dist/compiled/@vercel/og/noto-sans-v27-latin-regular.ttf")).catch(() => null);
  const fonts = [
    ...(sans ? [{ name: "Noto Sans", data: sans, style: "normal" as const, weight: 400 as const }] : []),
    { name: "Instrument Serif", data: serif, style: "italic" as const, weight: 400 as const },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Noto Sans",
          color: "#E8F6FF",
          background:
            "radial-gradient(55% 70% at 0% 0%, rgba(59,167,242,0.45), transparent 70%), radial-gradient(45% 60% at 100% 100%, rgba(127,231,214,0.28), transparent 70%), linear-gradient(160deg, #0B3D91 0%, #071B45 55%, #040E24 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#7FE7D6",
              color: "#071B45",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            FMP
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 26, fontWeight: 700, color: "#FFFFFF" }}>Full Stackers</span>
            <span style={{ fontSize: 20, color: "rgba(232,246,255,0.7)" }}>Mentorship Program</span>
          </div>
        </div>
          <span style={{ fontSize: 22, color: "#7FE7D6" }}>fullstackersmentorship.com</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#FFFFFF" }}>
            Learn tech with someone&nbsp;
            <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontSize: 92, color: "#7FE7D6" }}>in your corner.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "rgba(232,246,255,0.78)", maxWidth: 900 }}>
            Weekly 1:1 mentorship, honest feedback and a community that keeps you building.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", fontSize: 22 }}>
          <div style={{ display: "flex", gap: 14 }}>
            {["8 career paths", "Weekly 1:1 sessions", "Online + Lagos meetups"].map((t) => (
              <span
                key={t}
                style={{ display: "flex", padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(232,246,255,0.25)", background: "rgba(255,255,255,0.08)" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
