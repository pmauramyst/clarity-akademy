import { ImageResponse } from "next/og";
import { siteName, siteTagline } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteName} — ${siteTagline}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background:
            "linear-gradient(135deg, #0b1526 0%, #16263f 55%, #1d3557 100%)",
        }}
      >
        <svg width="72" height="72" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="9" fill="#4f6f63" />
          <path
            d="M16 6l1.6 8.4L26 16l-8.4 1.6L16 26l-1.6-8.4L6 16l8.4-1.6L16 6z"
            fill="#ffffff"
          />
        </svg>
        <div
          style={{
            marginTop: 40,
            fontSize: 76,
            fontWeight: 600,
            letterSpacing: -2,
            color: "#ffffff",
          }}
        >
          {siteName}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 34,
            color: "#b6c9c0",
          }}
        >
          {siteTagline}
        </div>
      </div>
    ),
    size
  );
}
