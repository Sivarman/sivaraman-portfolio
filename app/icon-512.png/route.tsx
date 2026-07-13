import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3b82f6, #a855f7)",
          color: "white",
          fontSize: 232,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        SG
      </div>
    ),
    { width: 512, height: 512 }
  );
}
