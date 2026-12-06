import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF7F4",
          border: "3px solid #B6895B",
          borderRadius: "14px",
          color: "#241C19",
          fontFamily: "Georgia, serif",
          fontSize: "30px",
          fontWeight: 600,
          letterSpacing: "-0.03em",
        }}
      >
        <span style={{ color: "#241C19" }}>N</span>
        <span style={{ color: "#9E4747" }}>B</span>
      </div>
    ),
    { ...size }
  );
}
