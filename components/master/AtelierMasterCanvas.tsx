"use client";

export default function AtelierMasterCanvas() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(120,0,0,0.35), #050505 45%, #000 100%)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div style={{ maxWidth: "900px", textAlign: "center" }}>
        <p
          style={{
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#fbbf24",
            marginBottom: "20px",
            fontSize: "12px",
          }}
        >
          Atelier
        </p>

        <h1
          style={{
            fontSize: "clamp(42px, 8vw, 96px)",
            fontWeight: 300,
            lineHeight: 1.05,
            marginBottom: "24px",
          }}
        >
          Sculpting light from stone
        </h1>

        <p
          style={{
            fontSize: "18px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.75)",
            maxWidth: "720px",
            margin: "0 auto 32px",
          }}
        >
          A cinematic digital atelier shaped for immersive experiences,
          expressive motion, and premium presentation.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              padding: "14px 24px",
              borderRadius: "999px",
              border: "none",
              background: "#fbbf24",
              color: "#111",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Enter Forge
          </button>

          <button
            style={{
              padding: "14px 24px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
              background: "transparent",
              color: "white",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            View Work
          </button>
        </div>
      </div>
    </main>
  );
}