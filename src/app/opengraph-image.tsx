import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = ".qid, the language of Quin OS";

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
            Inbora Studio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            The language of Quin OS
          </div>
          <div style={{ fontSize: "28px", color: "#9c9ca6", maxWidth: "900px", lineHeight: 1.35 }}>
            Windows, panels and whole desktops in a file you can read. Lessons, reference and a playground.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: "22px", color: "#787882" }}>qid run hello.qid</div>
      </div>
    ),
    { ...size }
  );
}
