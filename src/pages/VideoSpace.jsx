import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api";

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
            background: "rgba(167,139,250,0.85)",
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

function Skeleton({ w = "100%", h = 12, r = 6, colors }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: colors.softPanel,
        backgroundImage: `linear-gradient(90deg,transparent 0%,${colors.hover} 50%,transparent 100%)`,
        backgroundSize: "200% 100%",
        animation: "shimmer 1.6s ease-in-out infinite",
      }}
    />
  );
}

function StageMiniCard({ stage, colors, progress = 0 }) {
  const items = [
    { key: "queued", label: "Queued" },
    { key: "processing", label: "Generating video" },
    { key: "completed", label: "Completed" },
  ];

  const activeIndex =
    stage === "queued" ? 0 :
    stage === "processing" ? 1 :
    stage === "completed" ? 2 : -1;

  return (
    <div
      className="stage-mini-card"
      style={{
        width: 240,
        background: colors.softPanel,
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: 12,
        padding: "12px 12px",
      }}
    >
      <div style={{ fontSize: 11, color: colors.textFaint, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
        Video pipeline
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {items.map((item, idx) => {
          const done = activeIndex > idx || stage === "completed";
          const active = activeIndex === idx && stage !== "completed";
          return (
            <div
              key={item.key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "7px 8px",
                borderRadius: 8,
                background: active ? colors.purpleSoft : "transparent",
                border: active ? `1px solid ${colors.purpleBorder}` : "1px solid transparent",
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
                  background: done ? "rgba(74,222,128,0.12)" : active ? colors.purpleSoft : colors.inputBg,
                  color: done ? colors.greenLine : active ? colors.purpleText : colors.textFaint,
                  flexShrink: 0,
                }}
              >
                {done ? <CheckIcon /> : active ? <Spinner size={10} /> : null}
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: done ? colors.textSoft : active ? colors.purpleText : colors.textFaint,
                  fontWeight: active ? 600 : 400,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {(stage === "queued" || stage === "processing") && (
        <div style={{ marginTop: 10 }}>
          <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 6 }}>Progress {progress}%</div>
          <div style={{ height: 6, borderRadius: 999, background: colors.inputBg, overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.max(progress || 8, 8)}%`,
                height: "100%",
                background: "linear-gradient(90deg,#a78bfa,#7c3aed)",
                transition: "width 0.35s ease",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ComingSoon({ title, subtitle, colors }) {
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: 14,
        background: colors.softPanel,
        minHeight: 0,
        padding: 16,
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 360 }}>
        <div
          style={{
            width: 44,
            height: 44,
            margin: "0 auto 14px",
            borderRadius: 12,
            background: colors.inputBg,
            border: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.textFaint,
          }}
        >
          <VideoIcon />
        </div>
        <h3 style={{ fontSize: 15, color: colors.text, fontWeight: 700, marginBottom: 6 }}>{title}</h3>
        <p style={{ fontSize: 12.5, color: colors.textMuted, lineHeight: 1.6 }}>{subtitle}</p>
        <div
          style={{
            display: "inline-flex",
            marginTop: 14,
            padding: "5px 10px",
            borderRadius: 999,
            background: colors.purpleSoft,
            border: `1px solid ${colors.purpleBorder}`,
            color: colors.purpleText,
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

function VideoOutput({ state, status, result, error, colors }) {
  const videoUrl = result?.video_url || null;

  return (
    <div
      className="video-output-card"
      style={{
        background: colors.softPanel,
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: 12,
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      <div
        className="video-output-header"
        style={{
          padding: "10px 12px",
          borderBottom: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>Generated video</span>
        <span
          style={{
            padding: "2px 7px",
            borderRadius: 6,
            background: colors.purpleSoft,
            color: colors.purpleText,
            fontSize: 10.5,
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          GOOGLE MAX
        </span>
      </div>

      <div style={{ padding: 12 }}>
        {state === "idle" && (
          <div
            className="video-stage-frame"
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              border: `1px dashed ${colors.border}`,
              background: colors.inputBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.textFaint,
              fontSize: 12,
              textAlign: "center",
              padding: 12,
            }}
          >
            9:16 video output will appear here
          </div>
        )}

        {state === "loading" && (
          <div
            className="video-stage-frame"
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              border: `1px solid ${colors.border}`,
              background: colors.inputBg,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Skeleton h={180} r={10} colors={colors} />
              <Skeleton h={10} r={4} colors={colors} />
              <Skeleton h={10} r={4} w="78%" colors={colors} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingBottom: 8 }}>
              <Spinner size={20} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 3 }}>
                  {status === "queued" ? "Queued for generation" : "Generating video"}
                </div>
                <div style={{ fontSize: 11, color: colors.purpleText, fontWeight: 600 }}>Google Max running · please wait</div>
              </div>
            </div>
          </div>
        )}

        {state === "error" && (
          <div
            className="video-stage-frame"
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              border: `1px solid rgba(248,113,113,0.22)`,
              background: "rgba(248,113,113,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f87171",
              fontSize: 12,
              textAlign: "center",
              padding: 12,
            }}
          >
            {error || "Video generation failed"}
          </div>
        )}

        {state === "done" && videoUrl && (
          <div
            className="video-stage-frame"
            style={{
              aspectRatio: "9 / 16",
              maxHeight: 520,
              minHeight: 420,
              borderRadius: 10,
              overflow: "hidden",
              border: `1px solid ${colors.border}`,
              background: colors.panel,
            }}
          >
            <video
              controls
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              src={videoUrl}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PromptToUGCVideo({ colors }) {
  const [prompt, setPrompt] = useState("");
  const [submittedPrompt, setSubmittedPrompt] = useState("");
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const runGeneration = async () => {
    if (!prompt.trim()) return;

    const finalPrompt = prompt.trim();
    setSubmittedPrompt(finalPrompt);
    setPrompt("");
    setState("loading");
    setResult(null);
    setError("");

    try {
      const data = await api.post("/api/video/generate", {
        prompt: finalPrompt,
        model_key: "seedance_fast",
        duration_seconds: 4,
        aspect_ratio: "16:9",
        resolution: "480p",
        generate_audio: false,
      });

      setResult(data.generation);
      setState("done");
    } catch (err) {
      setError(err.message || "Video generation failed");
      setState("error");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minHeight: 0 }}>
      {state === "idle" ? (
        <div
          style={{
            flex: 1,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: 14,
            background: colors.softPanel,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 0,
            padding: 16,
          }}
        >
          <div style={{ textAlign: "center", maxWidth: 360 }}>
            <div
              style={{
                width: 46,
                height: 46,
                margin: "0 auto 14px",
                borderRadius: 12,
                background: colors.inputBg,
                border: `1px solid ${colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: colors.textFaint,
              }}
            >
              <VideoIcon />
            </div>
            <h3 style={{ fontSize: 15, color: colors.text, fontWeight: 700, marginBottom: 7 }}>Prompt to UGC Video</h3>
            <p style={{ fontSize: 12.5, color: colors.textMuted, lineHeight: 1.6 }}>
              Describe the video you want. This uses Seedance Fast on Cloudflare with 4s / 480p / 16:9 settings.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="video-results-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr",
            gap: 12,
            flex: 1,
            minHeight: 0,
            overflow: "auto",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <div
              style={{
                background: colors.softPanel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 12,
                padding: "12px 12px",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: colors.textFaint,
                  textTransform: "uppercase",
                  letterSpacing: 0.8,
                  marginBottom: 7,
                }}
              >
                Prompt
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: colors.textSoft, wordBreak: "break-word" }}>
                {submittedPrompt}
              </p>
            </div>

            <div
              className="stage-mini-card"
              style={{
                width: 240,
                background: colors.softPanel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 12,
                padding: "12px 12px",
              }}
            >
              <div style={{ fontSize: 11, color: colors.textFaint, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
                Video pipeline
              </div>
              <div style={{ fontSize: 12, color: state === "done" ? colors.greenLine : state === "error" ? "#f87171" : colors.purpleText, fontWeight: 600 }}>
                {state === "loading" ? "Generating with Seedance Fast..." : state === "done" ? "Generation completed" : error}
              </div>
            </div>
          </div>

          <div
            className="video-output-card"
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 12,
              overflow: "hidden",
              minWidth: 0,
            }}
          >
            <div
              className="video-output-header"
              style={{
                padding: "10px 12px",
                borderBottom: `1px solid ${colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>Generated video</span>
              <span
                style={{
                  padding: "2px 7px",
                  borderRadius: 6,
                  background: colors.purpleSoft,
                  color: colors.purpleText,
                  fontSize: 10.5,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                SEEDANCE FAST
              </span>
            </div>

            <div style={{ padding: 12 }}>
              {state === "loading" && (
                <div
                  className="video-stage-frame"
                  style={{
                    aspectRatio: "16 / 9",
                    borderRadius: 10,
                    border: `1px solid ${colors.border}`,
                    background: colors.inputBg,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 320,
                    padding: 12,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <Skeleton h={180} r={10} colors={colors} />
                    <Skeleton h={10} r={4} colors={colors} />
                    <Skeleton h={10} r={4} w="78%" colors={colors} />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingBottom: 8 }}>
                    <Spinner size={20} />
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: colors.textMuted, marginBottom: 3 }}>Generating video</div>
                      <div style={{ fontSize: 11, color: colors.purpleText, fontWeight: 600 }}>Cloudflare Seedance Fast · please wait</div>
                    </div>
                  </div>
                </div>
              )}

              {state === "error" && (
                <div
                  style={{
                    minHeight: 320,
                    borderRadius: 10,
                    border: "1px solid rgba(248,113,113,0.18)",
                    background: "rgba(248,113,113,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 16,
                    color: "#f87171",
                    fontSize: 12.5,
                    textAlign: "center",
                  }}
                >
                  {error}
                </div>
              )}

              {state === "done" && result?.video_url && (
                <div
                  className="video-stage-frame"
                  style={{
                    aspectRatio: "16 / 9",
                    borderRadius: 10,
                    overflow: "hidden",
                    border: `1px solid ${colors.border}`,
                    background: colors.panel,
                  }}
                >
                  <video
                    controls
                    playsInline
                    src={result.video_url}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div
        className="video-input-bar"
        style={{
          background: colors.inputBg,
          border: `1px solid ${colors.border}`,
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
          placeholder="Describe the video you want… e.g. cinematic creator shot, slow camera movement, skincare bottle in hand, clean bright bathroom"
          style={{
            flex: 1,
            minWidth: 0,
            background: "transparent",
            border: "none",
            outline: "none",
            color: colors.text,
            fontSize: 13,
            resize: "none",
            fontFamily: "inherit",
            lineHeight: 1.5,
            caretColor: "#a78bfa",
          }}
        />

        <div className="video-input-actions" style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 9px",
              borderRadius: 7,
              border: `1px solid ${colors.border}`,
              background: colors.softPanel,
              color: colors.textSoft,
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#a78bfa", flexShrink: 0 }} />
            Seedance Fast
          </div>

          <button
            onClick={runGeneration}
            disabled={!prompt.trim() || state === "loading"}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "none",
              background: prompt.trim() && state !== "loading" ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : colors.softPanel,
              color: prompt.trim() && state !== "loading" ? "#fff" : colors.textFaint,
              cursor: prompt.trim() && state !== "loading" ? "pointer" : "not-allowed",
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

export default function VideoSpace({ colors }) {
  const [mode, setMode] = useState("prompt");

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: colors.bg,
        color: colors.text,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        fontSize: 13,
        overflow: "hidden",
        transition: "background 0.2s ease, color 0.2s ease",
      }}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea, input { font-family: inherit; }
        textarea::placeholder, input::placeholder { color: ${colors.textFaint}; }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        button:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 999px; }

        .video-space-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 24px;
          border-bottom: 1px solid ${colors.border};
          flex-shrink: 0;
          background: ${colors.bg};
          gap: 12px;
        }

        .video-space-tabs {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .video-space-body {
          flex: 1;
          padding: 16px 24px 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        .video-results-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 12px;
        }

        @media (max-width: 980px) {
          .video-space-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 14px 16px;
          }

          .video-space-tabs {
            width: 100%;
            justify-content: flex-start;
          }

          .video-space-body {
            padding: 14px 16px 18px;
          }

          .video-results-grid {
            grid-template-columns: 1fr;
          }

          .stage-mini-card {
            width: 100% !important;
          }
        }

        @media (max-width: 620px) {
          .video-space-title {
            font-size: 17px !important;
          }

          .video-space-tabs button {
            width: 100%;
            justify-content: center;
          }

          .video-input-bar {
            flex-wrap: wrap;
            align-items: stretch !important;
          }

          .video-input-bar textarea {
            width: 100%;
            min-width: 100%;
            min-height: 72px;
          }

          .video-input-actions {
            width: 100%;
            justify-content: space-between;
          }

          .video-output-header {
            flex-wrap: wrap;
          }

          .video-stage-frame {
            min-height: 340px !important;
            max-height: none !important;
          }
        }

        @media (max-width: 420px) {
          .video-input-actions {
            flex-direction: column;
            align-items: stretch !important;
          }

          .video-input-actions > div,
          .video-input-actions > button {
            width: 100%;
            justify-content: center;
          }

          .video-stage-frame {
            min-height: 280px !important;
          }
        }
      `}</style>

      <header className="video-space-header">
        <h1 className="video-space-title" style={{ fontSize: 19, fontWeight: 700, color: colors.text, letterSpacing: "-0.01em" }}>
          Video Space
        </h1>

        <div className="video-space-tabs">
          {MODES.map((m) => {
            const Icon = m.icon;
            const isActive = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "7px 12px",
                  borderRadius: 8,
                  border: `1px solid ${isActive ? colors.purpleBorder : colors.border}`,
                  background: isActive ? colors.purpleSoft : colors.softPanel,
                  color: isActive ? colors.purpleText : colors.textMuted,
                  cursor: "pointer",
                  fontSize: 12.5,
                  fontWeight: isActive ? 600 : 400,
                  transition: "all 0.15s",
                }}
              >
                <Icon />
                {m.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="video-space-body">
        {mode === "prompt" ? (
          <PromptToUGCVideo colors={colors} />
        ) : mode === "url" ? (
          <ComingSoon
            title="Product URL to UGC Video"
            subtitle="We're still building URL analysis and auto-script generation for video. This workflow will be added soon."
            colors={colors}
          />
        ) : (
          <ComingSoon
            title="Image to UGC Video"
            subtitle="We're still building image-to-video motion generation. This workflow will be added soon."
            colors={colors}
          />
        )}
      </div>
    </div>
  );
}