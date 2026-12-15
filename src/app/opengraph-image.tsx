import { ImageResponse } from "next/og";

export const alt = "Mais Chopp Express — Distribuidora de chopp na Baixada Santista";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#130911",
          color: "#fff8e6",
          padding: 72,
          gap: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: 999,
            background: "#f4bc21",
            color: "#130911",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 0 0 10px #130911, 0 0 0 18px #f4bc21",
          }}
        >
          <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: -4, transform: "rotate(-6deg)" }}>+Chopp</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 10 }}>EXPRESS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#f4bc21", fontWeight: 700 }}>Itanhaém · Baixada Santista</div>
          <div style={{ fontSize: 70, fontWeight: 900, lineHeight: 1.02, marginTop: 12 }}>Chopp gelado com preço de fábrica</div>
          <div style={{ fontSize: 30, marginTop: 24, opacity: 0.85 }}>Distribuidor oficial Brahma · Heineken · Pabst</div>
        </div>
      </div>
    ),
    size,
  );
}
