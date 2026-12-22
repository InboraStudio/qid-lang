import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "QID (.qid) — Quin Interface Design Language";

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
          backgroundColor: "#08080a",
          color: "#ececef",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "1px solid #1e1e24",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "10px",
              border: "1px solid #2c2c34",
              backgroundColor: "#111115",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            .q
          </div>
          <div style={{ fontSize: "24px", color: "#88888f" }}>
            Inbora Studio · Quin OS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            QID (.qid) Language
          </div>
          <div style={{ fontSize: "28px", color: "#9c9ca6", maxWidth: "900px", lineHeight: 1.35 }}>
            Declarative UI, design tokens, spring motion, and Z-buffered 3D — compiled ahead of time to native C99.
          </div>
        </div>

        <div style={{ display: "flex", gap: "28px", fontSize: "20px", color: "#787882" }}>
          <span>23 Native Nodes</span>
          <span>·</span>
          <span>Zero JS VM</span>
          <span>·</span>
          <span>8 3D Primitives</span>
          <span>·</span>
          <span>qidc AOT C99</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
