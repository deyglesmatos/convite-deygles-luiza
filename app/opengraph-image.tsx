import { ImageResponse } from "next/og";

export const alt = "Chá de Casa Nova de Deygles e Luiza";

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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #fafbf8 0%, #f2f6ee 50%, #e8f0e2 100%)",
          color: "#353833",
          padding: "48px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid rgba(125, 155, 104, 0.35)",
            borderRadius: "36px",
            background: "rgba(255, 255, 255, 0.78)",
            padding: "58px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              textTransform: "uppercase",
              letterSpacing: "12px",
              color: "#60784f",
              marginBottom: "32px",
            }}
          >
            Chá de Casa Nova
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              lineHeight: 0.9,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "112px",
                fontFamily: "Georgia",
                fontWeight: 400,
              }}
            >
              Deygles
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "56px",
                fontFamily: "Georgia",
                fontStyle: "italic",
                color: "#7d9b68",
                margin: "14px 0",
              }}
            >
              &
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "112px",
                fontFamily: "Georgia",
                fontWeight: 400,
              }}
            >
              Luiza
            </div>
          </div>

          <div
            style={{
              width: "420px",
              height: "2px",
              display: "flex",
              background: "rgba(125, 155, 104, 0.35)",
              margin: "38px 0 28px",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
              fontSize: "29px",
              color: "#555c52",
            }}
          >
            <span>01 de novembro de 2026</span>
            <span style={{ color: "#7d9b68" }}>•</span>
            <span>14h30</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "26px",
              fontSize: "22px",
              color: "#62685f",
            }}
          >
            Esperamos você para celebrar conosco.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}