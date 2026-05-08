import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const name = searchParams.get("name") || "Developer";
  const username = searchParams.get("username") || "dev";
  const seniority = searchParams.get("seniority") || "Engineer";
  const specialization = searchParams.get("specialization") || "Software Development";
  const score = searchParams.get("score") || "—";
  const avatar = searchParams.get("avatar") || "";

  return new ImageResponse(
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0B1020 0%, #121826 50%, #0B1020 100%)",
        fontFamily: "system-ui, sans-serif",
        position: "relative",
      }}
    >
      {/* Glow effects */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "200px",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(79,140,255,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "200px",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      {/* Card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "60px",
          borderRadius: "32px",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(18,24,38,0.9)",
          boxShadow: "0 0 80px rgba(79,140,255,0.1)",
        }}
      >
        {/* Avatar */}
        {avatar && <img src={avatar} width={96} height={96} style={{ borderRadius: "24px", marginBottom: "24px" }} />}

        {/* Name */}
        <div
          style={{
            fontSize: "42px",
            fontWeight: 700,
            color: "#FFFFFF",
            marginBottom: "4px",
          }}
        >
          {name}
        </div>

        <div
          style={{
            fontSize: "18px",
            color: "#A1A1AA",
            marginBottom: "24px",
          }}
        >
          @{username}
        </div>

        {/* Badges */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "32px" }}>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.3)",
              color: "#10b981",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            ✓ AI Verified
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              background: "rgba(79,140,255,0.1)",
              border: "1px solid rgba(79,140,255,0.3)",
              color: "#4F8CFF",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {seniority}
          </div>
        </div>

        {/* Score */}
        {score !== "—" && (
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                background: "linear-gradient(135deg, #4F8CFF, #8B5CF6)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {score}
            </div>
            <div style={{ fontSize: "18px", color: "#A1A1AA" }}>/10</div>
          </div>
        )}

        {/* Specialization */}
        <div
          style={{
            fontSize: "16px",
            color: "#A1A1AA",
            marginTop: "12px",
          }}
        >
          {specialization}
        </div>
      </div>

      {/* Branding */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          DevProof
        </div>
        <div style={{ fontSize: "16px", fontWeight: 700, color: "#4F8CFF" }}>AI</div>
        <div style={{ fontSize: "12px", color: "#A1A1AA", marginLeft: "8px" }}>devproof-ai.mayyur.com</div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
