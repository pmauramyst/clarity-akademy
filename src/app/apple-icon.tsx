import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const alt = siteName;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#16263f",
          borderRadius: 40,
        }}
      >
        <svg width="96" height="96" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2l2.4 11.6L30 16l-11.6 2.4L16 30l-2.4-11.6L2 16l11.6-2.4L16 2z"
            fill="#ffffff"
          />
        </svg>
      </div>
    ),
    size
  );
}
