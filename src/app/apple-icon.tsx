import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f4bc21",
          color: "#130911",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 50, fontWeight: 900, letterSpacing: -2, transform: "rotate(-6deg)" }}>+Chopp</div>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 5 }}>EXPRESS</div>
      </div>
    ),
    size,
  );
}
