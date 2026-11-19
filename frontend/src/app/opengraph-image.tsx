import { ImageResponse } from "next/og";

// Shared Open Graph image, 1200x630, brand purple. Generated at build time
// by Next.js — no stock photo, no people, no claims.
export const runtime = "edge";
export const alt = "ByteUprise — Free Internships, AI & Web Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0A0A0A 0%, #1a0b2e 55%, #6D28D9 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
          ByteUprise
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#D8B4FE" }}>
          Free AI Full Stack Internships
        </div>
        <div style={{ fontSize: 32, marginTop: 12, color: "#E5E7EB" }}>
          AI solutions · Websites · Software — Pune, India
        </div>
        <div
          style={{
            marginTop: 48,
            width: 220,
            height: 10,
            borderRadius: 5,
            background: "#8C52FF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
