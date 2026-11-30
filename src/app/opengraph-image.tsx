import { ImageResponse } from "next/og";
import { personality, profile } from "@/data/portfolio";

export const alt = `${profile.name} — Full-Stack & Edge Engineer`;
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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f3eee3",
          backgroundImage:
            "radial-gradient(circle at 92% 8%, rgba(198,166,160,0.45), transparent 42%), radial-gradient(circle at 0% 100%, rgba(155,165,141,0.45), transparent 45%)",
          color: "#2f3830",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#66675c", fontStyle: "italic" }}>
          <div style={{ width: 18, height: 18, borderRadius: 999, background: "#c6a6a0" }} />
          {profile.domain}
          <span style={{ marginLeft: 16, fontSize: 20, fontStyle: "normal", fontFamily: "monospace" }}>
            {personality.status.toLowerCase()} · {personality.version}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, color: "#b98a83", fontStyle: "italic" }}>{personality.motto[0]}</div>
          <div style={{ fontSize: 72, fontWeight: 300, letterSpacing: -1 }}>{profile.name}</div>
          <div style={{ fontSize: 30, color: "#41483f" }}>Full-Stack & Edge Engineer — building 0-to-1 products</div>
        </div>
        <div style={{ fontSize: 22, color: "#66675c" }}>{personality.intro}</div>
      </div>
    ),
    size,
  );
}
