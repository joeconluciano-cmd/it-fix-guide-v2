import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared social-preview design: night sky, moon, big title. */
export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  const stars = Array.from({ length: 60 }, (_, i) => {
    const r = (n: number) => {
      const x = Math.sin((i + n) * 9301 + 49297) * 233280;
      return x - Math.floor(x);
    };
    return { left: r(0) * 1200, top: r(100) * 630, size: 1 + r(200) * 2.5, opacity: 0.3 + r(300) * 0.7 };
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(180deg, #03050d 0%, #070b1f 55%, #0e1334 100%)",
          color: "#eef2ff",
          position: "relative",
        }}
      >
        {stars.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              borderRadius: 999,
              background: i % 9 === 0 ? "#f3d27a" : "#eef2ff",
              opacity: s.opacity,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -160,
            width: 620,
            height: 620,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(201,216,255,0.28) 0%, rgba(201,216,255,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 90,
            width: 70,
            height: 70,
            borderRadius: 999,
            background: "radial-gradient(circle at 35% 35%, #fafbff, #c4cfec)",
          }}
        />
        <div style={{ fontSize: 30, color: "#f3d27a", letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div>
        <div
          style={{
            fontSize: title.length > 30 ? 84 : 104,
            fontWeight: 800,
            letterSpacing: -3,
            lineHeight: 1.02,
            marginTop: 18,
            maxWidth: 960,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 32, color: "#a9c1ff", marginTop: 34 }}>{footer}</div>
      </div>
    ),
    ogSize,
  );
}
