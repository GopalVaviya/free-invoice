import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = "Free Invoice Generator — Create & Download PDF Invoices";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #6366f1 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "rgba(255,255,255,0.2)",
            marginBottom: 32,
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 12h6M9 16h6M7 4h10a2 2 0 012 2v14l-4-2-4 2V6a2 2 0 012-2z"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <h1
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "white",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Free Invoice Generator
          </h1>
          <p
            style={{
              fontSize: 24,
              color: "rgba(255,255,255,0.8)",
              margin: 0,
              fontWeight: 400,
            }}
          >
            Create professional PDF invoices — no signup, 100% free
          </p>
        </div>

        {/* Feature pills */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 40,
          }}
        >
          {["No Login Required", "Multiple Templates", "Download PDF"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 100,
                  padding: "10px 24px",
                  fontSize: 18,
                  color: "white",
                  fontWeight: 500,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    background: "#34d399",
                  }}
                />
                {label}
              </div>
            )
          )}
        </div>

        {/* Domain */}
        <p
          style={{
            position: "absolute",
            bottom: 32,
            fontSize: 18,
            color: "rgba(255,255,255,0.5)",
            fontWeight: 500,
          }}
        >
          free-invoice.com
        </p>
      </div>
    ),
    { ...size }
  );
}
