import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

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
          padding: "56px",
          background:
            "linear-gradient(135deg, #f7f1df 0%, #f7f6f0 42%, #e6efe5 100%)",
          color: "#10201b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              height: "72px",
              width: "72px",
              borderRadius: "9999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #f0c55b 0%, #d98a24 100%)",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            SS
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                fontSize: 20,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#6a756f",
              }}
            >
              Homeowner Tool
            </span>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {siteConfig.name}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              maxWidth: "900px",
              fontSize: 72,
              lineHeight: 1.02,
              letterSpacing: "-0.05em",
              fontWeight: 700,
            }}
          >
            Estimate solar savings with clarity, not sales pressure.
          </div>
          <div
            style={{
              maxWidth: "880px",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#4d5e58",
            }}
          >
            Monthly savings, payback period, tax credit value, and a 20-year
            utility comparison in one clean experience.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          {["Transparent assumptions", "Cash or loan", "SEO-ready MVP"].map(
            (item) => (
              <div
                key={item}
                style={{
                  borderRadius: "9999px",
                  border: "1px solid rgba(16, 32, 27, 0.14)",
                  padding: "12px 20px",
                  fontSize: 22,
                  color: "#2f403a",
                  background: "rgba(255,255,255,0.65)",
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    size,
  );
}
