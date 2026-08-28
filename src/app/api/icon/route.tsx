import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sizeParam = searchParams.get("size") || "192";
  const s = parseInt(sizeParam, 10);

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
          borderRadius: s * 0.22,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <span
          style={{
            fontSize: s * 0.5,
            fontWeight: 800,
            color: "white",
            letterSpacing: s * -0.015,
            lineHeight: 1,
          }}
        >
          IG
        </span>
      </div>
    ),
    { width: s, height: s }
  );
}
