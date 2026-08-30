import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          alignItems: "center",
          background: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#0a66ff", fontWeight: 500, marginBottom: 28 }}>
          Бобруйск · удалённо и с выездом
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 68,
            fontWeight: 700,
            color: "#1d1d1f",
            textAlign: "center",
            letterSpacing: -2,
            lineHeight: 1.1,
          }}
        >
          <div style={{ display: "flex" }}>Настройка техники Apple.</div>
          <div style={{ display: "flex" }}>Без нервов.</div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#6e6e73", marginTop: 32 }}>EnjoyApple.by</div>
      </div>
    ),
    { ...size }
  );
}
