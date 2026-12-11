import { ImageResponse } from "next/og";

export const alt =
  "Sandya Hafifuddin Faristyo — UI/UX Designer & Web Development Enthusiast";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1220",
          color: "#E2E8F0",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#2563EB",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              SF
            </div>
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.14em",
                color: "#94A3B8",
                textTransform: "uppercase",
              }}
            >
              SANDYA.F / DIGITAL PORTFOLIO
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              color: "#60A5FA",
              backgroundColor: "rgba(37, 99, 235, 0.16)",
              border: "1px solid rgba(96, 165, 250, 0.35)",
              padding: "8px 18px",
              borderRadius: "999px",
            }}
          >
            UI/UX Design &amp; Web Development
          </span>
        </div>

        {/* Main Identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Sandya Hafifuddin Faristyo
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#94A3B8",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Designing meaningful experiences. Building digital solutions.
          </div>
        </div>

        {/* Bottom Divider & Metadata */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#1E293B",
              display: "flex",
            }}
          >
            <div
              style={{
                width: "260px",
                height: "2px",
                backgroundColor: "#2563EB",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: "18px",
              color: "#94A3B8",
            }}
          >
            <span>SMK Telkom Sidoarjo — SIJA</span>
            <span>Sidoarjo, East Java, Indonesia</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
