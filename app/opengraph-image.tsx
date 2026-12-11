import { ImageResponse } from "next/og";

export const alt = "SaviNexa Talent Solution: The right people move business forward.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const steps = ["Talent", "Strategy", "Right People", "Business Growth"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1e2761",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "white",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontFamily: "sans-serif" }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: "#f5a524" }} />
          <span style={{ fontWeight: 700 }}>SaviNexa</span>
          <span style={{ opacity: 0.7, fontSize: 22, letterSpacing: 4 }}>TALENT SOLUTION</span>
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, maxWidth: 980 }}>
          The right people move business forward.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, fontFamily: "sans-serif" }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ padding: "10px 20px", borderRadius: 999, border: "1.5px solid rgba(255,255,255,0.35)" }}>{s}</span>
              {i < steps.length - 1 ? <span style={{ color: "#f5a524" }}>→</span> : null}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
