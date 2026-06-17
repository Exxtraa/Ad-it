import { useEffect, useState } from "react";

function SparkleIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Spinner({ size = 18 }) {
  const bars = 12;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: size * 0.08,
            height: size * 0.28,
            borderRadius: 999,
            background: "rgba(255,255,255,0.9)",
            transformOrigin: `50% ${size * 0.5}px`,
            transform: `rotate(${i * 30}deg) translateX(-50%) translateY(-${size * 0.5}px)`,
            animation: `ios-spin-fade 1.2s linear ${-(bars - i) * (1.2 / bars)}s infinite`,
            opacity: 0,
          }}
        />
      ))}
      <style>{`@keyframes ios-spin-fade{0%{opacity:.95}100%{opacity:0.05}}`}</style>
    </div>
  );
}

function Skeleton({ w = "100%", h = 12, r = 6 }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: "rgba(255,255,255,0.04)",
        backgroundImage: "linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.05) 50%,rgba(255,255,255,0) 100%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.6s ease-in-out infinite",
      }}
    />
  );
}

function StageMiniCard({ stage }) {
  const items = [
    { key: "enhancing", label: "Enhancing prompt" },
    { key: "hooks", label: "Adding TikTok hooks" },
    { key: "generating", label: "Started generation" },
  ];

  const activeIndex = items.findIndex((i) => i.key === stage);

  return (
    <div
      style={{
        width: 240,
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        padding: "12px 12px",
      }}
    >
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.28)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
        Video pipeline
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {items.map((item, idx) => {
          const done = activeIndex > idx || stage === "done";
          const active = activeIndex === idx && stage !== "done";
          return (
            <div
              key={item.key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 8px",
                borderRadius: 8,
                background: active ? "rgba(167,139,250,0.08)" : "transparent",
                border: active ? "1px solid rgba(167,139,250,0.15)" : "1px solid transparent",
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: done ? "rgba(74,222,128,0.12)" : active ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.06)",
                  color: done ? "#4ade80" : active ? "#c4b5fd" : "rgba(255,255,255,0.22)",
                  flexShrink: 0,
                }}
              >
                {done ? <CheckIcon /> : active ? <Spinner size={10} /> : null}
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: done ? "rgba(255,255,255,0.72)" : active ? "#c4b5fd" : "rgba(255,255,255,0.3)",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ComingSoon({ title, subtitle }) {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14,
        background: "rgba(255,255,255,0.02)",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 360 }}>
        <div
          style={{
            width: 44,
            height: 44,
            margin: "0 auto 14px",
            borderRadius: 12,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.28)",
          }}
        >
          <VideoIcon />
        </div>
        <h3 style={{ fontSize: 15, color: "#fff", fontWeight: 700, marginBottom: 6 }}>{title}</h3>
        <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.34)", lineHeight: 1.6 }}>{subtitle}</p>
        <div
          style={{
            display: "inline-flex",
            marginTop: 14,
            padding: "5px 10px",
            borderRadius: 999,
            background: "rgba(167,139,250,0.08)",
            border: "1px solid rgba(167,139,250,0.16)",
            color: "#c4b5fd",
            fontSize: 11.5,
            fontWeight: 600,
          }}
        >
          Coming soon
        </div>
      </div>
    </div>
  );
}

function VideoOutput({ state, stage }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      <div
        style={{
          padding: "10px 12px",
          borderBottom: "1px solid rgba(255,255,255,0.055)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.42)", fontWeight: 500 }}>Generated video</span>
        <span
          style={{
            padding: "2px 7px",
            borderRadius: 6,
            background: "rgba(167,139,250,0.08)",
            color: "#c4b5fd",
            fontSize: 10.5,
            fontWeight: 600,
          }}
        >
          GOOGLE MAX
        </span>
      </div>

      <div style={{ padding: 12 }}>
        {state === "idle" && (
          <div
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              border: "1px dashed rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.015)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.16)",
              fontSize: 12,
            }}
          >
            9:16 video output will appear here
          </div>
        )}

        {state === "loading" && (
          <div
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.015)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Skeleton h={180} r={10} />
              <Skeleton h={10} r={4} />
              <Skeleton h={10} r={4} w="78%" />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingBottom: 8 }}>
              <Spinner size={20} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginBottom: 3 }}>
                  {stage === "enhancing"
                    ? "Enhancing prompt"
                    : stage === "hooks"
                    ? "Adding TikTok hooks"
                    : "Started generation"}
                </div>
                <div style={{ fontSize: 11, color: "#c4b5fd", fontWeight: 600 }}>Google Max running · please wait</div>
              </div>
            </div>
          </div>
        )}

        {state === "done" && (
          <div
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.06)",
              background: "#111",
            }}
          >
            <video
              controls
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PromptToUGCVideo() {
  const [prompt, setPrompt] = useState("");
  const [submittedPrompt, setSubmittedPrompt] = useState("");
  const [state, setState] = useState("idle");
  const [stage, setStage] = useState("enhancing");

  const runGeneration = () => {
    if (!prompt.trim()) return;
    const finalPrompt = prompt.trim();
    setSubmittedPrompt(finalPrompt);
    setPrompt("");
    setState("loading");
    setStage("enhancing");

    setTimeout(() => setStage("hooks"), 1800);
    setTimeout(() => setStage("generating"), 3600);
    setTimeout(() => setState("done"), 6200);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minHeight: 0 }}>
      {state === "idle" ? (
        <div
          style={{
            flex: 1,
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            background: "rgba(255,255,255,0.02)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center", maxWidth: 360 }}>
            <div
              style={{
                width: 46,
                height: 46,
                margin: "0 auto 14px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255,255,255,0.26)",
              }}
            >
              <VideoIcon />
            </div>
            <h3 style={{ fontSize: 15, color: "#fff", fontWeight: 700, marginBottom: 7 }}>Prompt to UGC Video</h3>
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.34)", lineHeight: 1.6 }}>
              Describe the video you want. We currently support only vertical 9:16 UGC output using Google Max.
            </p>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr",
            gap: 12,
            flex: 1,
            minHeight: 0,
            overflow: "auto",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: "12px 12px",
              }}
            >
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.28)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 7 }}>
                Prompt
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: "rgba(255,255,255,0.76)" }}>
                {submittedPrompt}
              </p>
            </div>

            {state === "loading" || state === "done" ? <StageMiniCard stage={state === "done" ? "done" : stage} /> : null}
          </div>

          <VideoOutput state={state} stage={stage} />
        </div>
      )}

      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 12,
          padding: "10px 12px",
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              runGeneration();
            }
          }}
          rows={2}
          placeholder="Describe the UGC video you want… e.g. 'A creator holding a skincare bottle, fast hook in first 2 seconds, clean bathroom background, bright natural light, TikTok style'"
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#e2e8f0",
            fontSize: 13,
            resize: "none",
            fontFamily: "inherit",
            lineHeight: 1.5,
            caretColor: "#a78bfa",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 9px",
              borderRadius: 7,
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.72)",
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#a78bfa", flexShrink: 0 }} />
            Google Max
          </div>

          <button
            onClick={runGeneration}
            disabled={!prompt.trim()}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "none",
              background: prompt.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : "rgba(255,255,255,0.06)",
              color: prompt.trim() ? "#fff" : "rgba(255,255,255,0.25)",
              cursor: prompt.trim() ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.15s",
              flexShrink: 0,
            }}
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

const MODES = [
  { id: "prompt", label: "Prompt to UGC Video", icon: SparkleIcon },
  { id: "url", label: "Product URL to UGC Video", icon: LinkIcon },
  { id: "image", label: "Image to UGC Video", icon: ImageIcon },
];

export default function VideoSpace() {
  const [mode, setMode] = useState("prompt");

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0a",
        color: "#e2e8f0",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: 13,
        overflow: "hidden",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea, input { font-family: inherit; }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .mode-btn:hover {
          background: rgba(255,255,255,0.06) !important;
          border-color: rgba(255,255,255,0.12) !important;
        }
        .mode-btn:hover .mode-label {
          color: rgba(255,255,255,0.9) !important;
        }
        button:focus-visible {
          outline: 2px solid #a78bfa;
          outline-offset: 2px;
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 999px; }
      `}</style>

      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.055)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          
          <div>
            <h1 style={{ fontSize: 19, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>Video Space</h1>
            
          </div>
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {MODES.map((m) => {
            const Icon = m.icon;
            const isActive = mode === m.id;
            return (
              <button
                key={m.id}
                className="mode-btn"
                onClick={() => setMode(m.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "7px 12px",
                  borderRadius: 8,
                  border: `1px solid ${isActive ? "rgba(167,139,250,0.35)" : "rgba(255,255,255,0.08)"}`,
                  background: isActive ? "rgba(167,139,250,0.1)" : "rgba(255,255,255,0.03)",
                  color: isActive ? "#c4b5fd" : "rgba(255,255,255,0.45)",
                  cursor: "pointer",
                  fontSize: 12.5,
                  fontWeight: isActive ? 600 : 400,
                  transition: "all 0.15s",
                }}
              >
                <Icon />
                <span className="mode-label">{m.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div style={{ flex: 1, padding: "16px 24px 20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {mode === "prompt" ? (
          <PromptToUGCVideo />
        ) : mode === "url" ? (
          <ComingSoon
            title="Product URL to UGC Video"
            subtitle="We’re still building URL analysis and auto-script generation for video. This workflow will be added soon."
          />
        ) : (
          <ComingSoon
            title="Image to UGC Video"
            subtitle="We’re still building image-to-video motion generation. This workflow will be added soon."
          />
        )}
      </div>
    </div>
  );
}