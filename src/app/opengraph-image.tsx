import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "KrishiAI Plantation Tracker — satellite-powered plantation monitoring";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #063b2c 0%, #087f5b 58%, #b7df8a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, opacity: 0.9 }}>
          KRISHIAI • SMART AGRICULTURE
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 800 }}>
            Plantation Tracker
          </div>
          <div style={{ fontSize: 32, opacity: 0.95 }}>
            Satellite monitoring • Tree survival • Carbon intelligence
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, opacity: 0.85 }}>
          Track every tree. Measure real impact.
        </div>
      </div>
    ),
    { ...size },
  );
}
