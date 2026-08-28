import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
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
          borderRadius: 8,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <span
          style={{
            fontSize: 17,
            fontWeight: 800,
            color: "white",
            letterSpacing: "-0.5px",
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
