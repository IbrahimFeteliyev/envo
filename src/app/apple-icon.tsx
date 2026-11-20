import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0b10" }}>
        <svg width="104" height="104" viewBox="0 0 40 40">
          <path d="M18 18H0A18 18 0 0 1 18 0Z" fill="#fff" />
          <circle cx="31" cy="9" r="9" fill="#fff" />
          <rect x="0" y="22" width="18" height="18" rx="5" fill="#fff" />
          <path d="M22 22H40A18 18 0 0 1 22 40Z" fill="#ff4b2b" />
        </svg>
      </div>
    ),
    size,
  );
}
