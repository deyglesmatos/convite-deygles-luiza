import { ImageResponse } from "next/og";

export const alt = "Chá de Casa Nova | Deygles & Luiza";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 12% 18%, rgba(125,155,104,.16), transparent 30%), radial-gradient(circle at 88% 82%, rgba(125,155,104,.14), transparent 32%), #fafbf8",
          color: "#353833",
          padding: "54px",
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
            border: "2px solid rgba(125,155,104,.34)",
            borderRadius: "38px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 24,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#60784f",
            }}
          >
            Chá de Casa Nova
          </div>

          <div
            style={{
              marginTop: 24,
              fontFamily: "serif",
              fontSize: 94,
              lineHeight: 1,
            }}
          >
            Deygles <span style={{ color: "#7d9b68" }}>&</span> Luiza
          </div>

          <div
            style={{
              width: 270,
              height: 2,
              marginTop: 34,
              background: "rgba(125,155,104,.38)",
            }}
          />

          <div
            style={{
              marginTop: 30,
              display: "flex",
              gap: 28,
              fontSize: 28,
              color: "#62685f",
            }}
          >
            <span>01 de novembro de 2026</span>
            <span>•</span>
            <span>14h30</span>
          </div>

          <div
            style={{
              marginTop: 20,
              fontSize: 22,
              color: "#60784f",
            }}
          >
            Campo do Coelho — Nova Friburgo
          </div>
        </div>
      </div>
    ),
    size,
  );
}
