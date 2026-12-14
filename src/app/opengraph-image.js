import { ImageResponse } from "next/og";

export const alt = "Kingsmen Security & Facility Management Services in Bangalore";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #040c1e 0%, #081838 60%, #0d224a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "4px",
            color: "#FFD700",
          }}
        >
          <span>KINGSMEN SECURITY • BANGALORE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "1px",
            }}
          >
            SECURITY. DISCIPLINE. TRUST.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "rgba(255, 255, 255, 0.85)",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            PSARA-Compliant Security Guards, Integrated Facility Management, CCTV & Manpower Across Bangalore.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 215, 0, 0.35)",
            paddingTop: "24px",
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          <span>24/7 Command Center • Marathahalli, Bengaluru</span>
          <span style={{ color: "#FFD700", fontWeight: 700 }}>Free Site Assessment</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
