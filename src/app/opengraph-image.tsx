import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { natallyData } from "@/data/natally";

export const alt = `${natallyData.profile.name} — ${natallyData.profile.currentRole} | RH Estratégico & DHO`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const profilePhotoBase64 = await readFile(
  join(process.cwd(), "public/images/natally-perfil.jpeg"),
  "base64"
);
const profilePhotoSrc = `data:image/jpeg;base64,${profilePhotoBase64}`;

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#FAF7F4",
          padding: "46px",
          position: "relative",
          color: "#241C19",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer matte gold hairline frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1.5px solid #E5DCD2",
            backgroundColor: "#FFFFFF",
            padding: "48px 56px",
            position: "relative",
          }}
        >
          {/* Left Accent Strip */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 40,
              bottom: 40,
              width: "4px",
              backgroundColor: "#9E4747",
            }}
          />

          {/* Left Editorial Content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "670px",
              height: "100%",
              paddingRight: "24px",
            }}
          >
            {/* Top Meta Row */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(85, 107, 94, 0.12)",
                  border: "1px solid rgba(85, 107, 94, 0.28)",
                  color: "#556B5E",
                  fontSize: "14px",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                GPTW LATAM (JUL 2026–JUL 2027) · EXPRO
              </div>
              <span
                style={{
                  fontSize: "15px",
                  fontFamily: "sans-serif",
                  color: "#5A4F4A",
                  letterSpacing: "0.04em",
                }}
              >
                {natallyData.profile.shortLocation}
              </span>
            </div>

            {/* Center Title & Positioning */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
                <span
                  style={{
                    fontSize: "72px",
                    fontWeight: 600,
                    lineHeight: 1.02,
                    color: "#241C19",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {natallyData.profile.name}
                </span>
              </div>

              <div
                style={{
                  width: "84px",
                  height: "2px",
                  backgroundColor: "#B6895B",
                }}
              />

              <div
                style={{
                  fontSize: "24px",
                  lineHeight: 1.4,
                  color: "#9E4747",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                }}
              >
                HR Coordinator · RH Estratégico & DHO
              </div>

              <div
                style={{
                  fontSize: "19px",
                  lineHeight: 1.55,
                  color: "#5A4F4A",
                  fontFamily: "sans-serif",
                }}
              >
                Treinamento e Desenvolvimento · Análise Comportamental · Gestão de Pessoas · Profissional Coaching
              </div>
            </div>

            {/* Bottom Signature Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #E5DCD2",
                paddingTop: "18px",
                fontFamily: "sans-serif",
                fontSize: "16px",
                color: "#5A4F4A",
              }}
            >
              <span>Conectando pessoas, cultura e resultados sustentáveis.</span>
              <span style={{ color: "#B6895B", fontWeight: 600 }}>
                {natallyData.profile.followersDisplay}
              </span>
            </div>
          </div>

          {/* Right Framed Portrait */}
          <div
            style={{
              display: "flex",
              position: "relative",
              width: "334px",
              height: "384px",
            }}
          >
            {/* Offset matte gold frame */}
            <div
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                width: "316px",
                height: "366px",
                border: "2px solid #B6895B",
                borderRadius: "20px",
              }}
            />
            <div
              style={{
                display: "flex",
                position: "absolute",
                top: "0px",
                left: "0px",
                width: "316px",
                height: "366px",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid #E5DCD2",
                backgroundColor: "#F4EFEA",
              }}
            >
              <img
                src={profilePhotoSrc}
                alt={natallyData.profile.name}
                width={316}
                height={366}
                style={{
                  width: "316px",
                  height: "366px",
                  objectFit: "cover",
                  objectPosition: "top",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
