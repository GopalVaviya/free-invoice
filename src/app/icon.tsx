import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4f46e5, #6366f1)",
          borderRadius: 12,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <span
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: "white",
            letterSpacing: "-0.8px",
            lineHeight: 1,
          }}
        >
          IG
        </span>
      </div>
    ),
    { ...size }
  );
}
