import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/constants";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: 24,
          padding: 96,
          background:
            "radial-gradient(circle at 15% 15%, rgba(59,130,246,0.35), transparent 45%), radial-gradient(circle at 85% 85%, rgba(168,85,247,0.35), transparent 45%), #050816",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 20,
            background: "linear-gradient(135deg, #3b82f6, #a855f7)",
            color: "white",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          SG
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 800,
            color: "white",
            letterSpacing: -1.5,
          }}
        >
          {SITE_CONFIG.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 500,
            color: "#94a3b8",
          }}
        >
          Software Engineer &amp; AI Developer
        </div>
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 12,
          }}
        >
          {["Next.js", "FastAPI", "LangGraph", "Gemini AI"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#e2e8f0",
                fontSize: 22,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
