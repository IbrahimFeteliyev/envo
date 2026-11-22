import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/fonts");

// Loaded once at module scope so image routes stay statically generated.
const [medium, bold] = await Promise.all([
  readFile(join(fontDir, "Geist-500.ttf")),
  readFile(join(fontDir, "Geist-700.ttf")),
]);

/**
 * Branded Open Graph image (1200×630) rendered at build time.
 * Uses a bundled Geist TTF so Azerbaijani (ə, ğ, ı) and Cyrillic render correctly.
 */
export async function renderOg({
  eyebrow,
  title,
  accent = "#ff4b2b",
  tone = "#fff1ed",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  tone?: string;
}) {
  const clean = title.replace(/\*/g, "");
  const size = clean.length > 70 ? 54 : clean.length > 44 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#ffffff",
          backgroundImage:
            "linear-gradient(to right, rgba(11,11,16,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,16,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          fontFamily: "Geist",
          color: "#0b0b10",
          position: "relative",
        }}
      >
        {/* Large flat logo primitives (quarter circle + rounded square) in the page colours. */}
        <div style={{ position: "absolute", right: 72, top: 64, display: "flex", gap: 20 }}>
          <div style={{ width: 150, height: 150, background: tone, borderRadius: 32 }} />
          <div style={{ width: 150, height: 150, background: accent, borderTopRightRadius: 150 }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="44" height="44" viewBox="0 0 40 40">
            <path d="M18 18H0A18 18 0 0 1 18 0Z" fill="#0b0b10" />
            <circle cx="31" cy="9" r="9" fill="#0b0b10" />
            <rect x="0" y="22" width="18" height="18" rx="5" fill="#0b0b10" />
            <path d="M22 22H40A18 18 0 0 1 22 40Z" fill={accent} />
          </svg>
          <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: -2 }}>{siteConfig.name.toLowerCase()}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, fontWeight: 500, color: "#6e6e79", textTransform: "uppercase", letterSpacing: 2 }}>
            <div style={{ width: 14, height: 14, background: accent, borderRadius: 3, transform: "rotate(45deg)" }} />
            {eyebrow}
          </div>
          <div style={{ marginTop: 22, fontSize: size, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5 }}>{clean}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#6e6e79", fontWeight: 500 }}>
          {/* Print the domain only once the confirmed domain is configured (NEXT_PUBLIC_SITE_URL). */}
          <span>{siteConfig.hasConfirmedDomain ? siteConfig.url.replace(/^https?:\/\//, "") : siteConfig.name}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: 9999, background: "#10b981" }} />
            Web · Mobile · CRM/ERP
          </span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
