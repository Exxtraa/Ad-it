import { useEffect, useRef, useState } from "react";

// ── Icons ──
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
function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
function UploadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  );
}
function ChevronIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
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
function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

// ── iOS-style Spinner ──
function Spinner({ size = 20 }) {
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
            background: "rgba(255,255,255,0.85)",
            transformOrigin: `50% ${size * 0.5}px`,
            transform: `rotate(${i * 30}deg) translateX(-50%) translateY(-${size * 0.5}px)`,
            animation: `ios-spin-fade 1.2s linear ${-(bars - i) * (1.2 / bars)}s infinite`,
            opacity: 0,
          }}
        />
      ))}
      <style>{`@keyframes ios-spin-fade{0%{opacity:.9}100%{opacity:0.05}}`}</style>
    </div>
  );
}

// ── Shimmer Skeleton ──
function Skeleton({ w = "100%", h = 180, r = 10 }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        background: "rgba(255,255,255,0.045)",
        backgroundImage: "linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.04) 50%,rgba(255,255,255,0) 100%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.6s ease-in-out infinite",
      }}
    />
  );
}

// ── Fade text cycling ──
const LOADING_TEXTS = [
  "Analysing your input…",
  "Building creative concept…",
  "Generating composition…",
  "Adding fine details…",
  "Almost there…",
];

function FadeText({ model }) {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setTimeout(() => {
        setIdx((p) => (p + 1) % LOADING_TEXTS.length);
        setVisible(true);
      }, 400);
    };
    const t = setInterval(cycle, 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        fontSize: 11.5,
        color: "rgba(255,255,255,0.35)",
        textAlign: "center",
        transition: "opacity 0.4s",
        opacity: visible ? 1 : 0,
        lineHeight: 1.5,
        padding: "0 12px",
      }}
    >
      {LOADING_TEXTS[idx]}
      <br />
      <span style={{ color: "#a78bfa", fontWeight: 600 }}>{model}</span> model · please wait
    </div>
  );
}

// ── Model selector ──
const MODELS = [
  { id: "fast", label: "Fast", desc: "Quick generation" },
  { id: "pro", label: "Pro", desc: "High quality" },
  { id: "max", label: "Max", desc: "Best detail" },
];

function ModelPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const current = MODELS.find((m) => m.id === value);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((p) => !p)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 9px",
          borderRadius: 7,
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.04)",
          color: "rgba(255,255,255,0.7)",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 500,
          transition: "all 0.12s",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: value === "fast" ? "#4ade80" : value === "pro" ? "#a78bfa" : "#f9a8d4", flexShrink: 0 }} />
        {current.label}
        <ChevronIcon />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 6px)",
            left: 0,
            background: "#111",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 9,
            overflow: "hidden",
            minWidth: 150,
            zIndex: 100,
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => { onChange(m.id); setOpen(false); }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 12px",
                background: value === m.id ? "rgba(167,139,250,0.08)" : "transparent",
                border: "none",
                color: value === m.id ? "#c4b5fd" : "rgba(255,255,255,0.65)",
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: value === m.id ? 600 : 400,
                textAlign: "left",
                transition: "background 0.1s",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: m.id === "fast" ? "#4ade80" : m.id === "pro" ? "#a78bfa" : "#f9a8d4" }} />
              <span style={{ flex: 1 }}>{m.label}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.28)" }}>{m.desc}</span>
              {value === m.id && <CheckIcon />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Generated image card ──
function GeneratedCard({ state, model, prompt, url, uploadedImg }) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(prompt || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "10px 12px",
          borderBottom: "1px solid rgba(255,255,255,0.055)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>Generated image</span>
        <div style={{ display: "flex", gap: 6 }}>
          <span style={{ padding: "2px 7px", borderRadius: 5, background: "rgba(167,139,250,0.1)", color: "#c4b5fd", fontSize: 10.5, fontWeight: 600 }}>
            {model.toUpperCase()}
          </span>
        </div>
      </div>

      <div style={{ padding: 12, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {state === "loading" ? (
          <>
            <Skeleton h={200} />
            <Skeleton h={12} r={4} />
            <Skeleton h={12} r={4} w="70%" />
            <div style={{ marginTop: 4, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "8px 0" }}>
              <Spinner size={22} />
              <FadeText model={model.charAt(0).toUpperCase() + model.slice(1)} />
            </div>
          </>
        ) : state === "done" ? (
          <>
            <div
              style={{
                borderRadius: 8,
                overflow: "hidden",
                background: "rgba(255,255,255,0.04)",
                aspectRatio: "4/3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <img
                src={`https://picsum.photos/seed/${encodeURIComponent(prompt || url || "ugc")}/600/450`}
                alt="Generated UGC ad"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", animation: "fadeIn 0.6s ease" }}
              />
            </div>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <button
                onClick={copyPrompt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "5px 9px",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "transparent",
                  color: "rgba(255,255,255,0.45)",
                  cursor: "pointer",
                  fontSize: 11.5,
                  transition: "all 0.12s",
                }}
              >
                <CopyIcon />
                {copied ? "Copied" : "Copy prompt"}
              </button>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "5px 9px",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(167,139,250,0.08)",
                  color: "#c4b5fd",
                  cursor: "pointer",
                  fontSize: 11.5,
                  fontWeight: 600,
                  transition: "all 0.12s",
                }}
              >
                <DownloadIcon />
                Download
              </button>
            </div>
          </>
        ) : (
          <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.15)", fontSize: 12 }}>
            Output will appear here
          </div>
        )}
      </div>
    </div>
  );
}

// ── Enhanced prompt card ──
function EnhancedPromptCard({ state, enhanced, onEnhancedSend, model, onChange }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,0.055)", display: "flex", alignItems: "center", gap: 7 }}>
        <SparkleIcon />
        <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>AI enhanced prompt</span>
      </div>
      <div style={{ padding: 12 }}>
        {state === "loading" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Skeleton h={12} r={4} />
            <Skeleton h={12} r={4} />
            <Skeleton h={12} r={4} w="60%" />
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
              <Spinner size={16} />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Enhancing your input…</span>
            </div>
          </div>
        ) : state === "done" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.6, margin: 0 }}>{enhanced}</p>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
              <button
                onClick={() => onEnhancedSend(enhanced)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  borderRadius: 7,
                  border: "none",
                  background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                <SendIcon />
                Generate with this
              </button>
            </div>
          </div>
        ) : (
          <div style={{ height: 70, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.15)", fontSize: 12 }}>
            Enhanced prompt will appear here
          </div>
        )}
      </div>
    </div>
  );
}

// ════════════════════════════════
// ── MODE VIEWS ──
// ════════════════════════════════

function PromptMode() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("pro");
  const [submitted, setSubmitted] = useState(null);
  const [genState, setGenState] = useState("idle");
  const textRef = useRef();

  const handleSend = () => {
    if (!prompt.trim()) return;
    setSubmitted({ prompt: prompt.trim(), model });
    setPrompt("");
    setGenState("loading");
    setTimeout(() => setGenState("done"), 4000);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14 }}>
      {submitted ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, flex: 1, minHeight: 0, overflow: "auto" }}>
          {/* Left — prompt sent */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 6, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.8 }}>Your prompt</div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", lineHeight: 1.6, margin: 0 }}>{submitted.prompt}</p>
            </div>

            {genState === "loading" && (
              <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 14px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12 }}>
                <Spinner size={18} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>Processing with {submitted.model} model…</span>
              </div>
            )}

            {genState === "done" && (
              <div style={{ padding: "10px 14px", background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)", borderRadius: 12 }}>
                <span style={{ fontSize: 12, color: "#4ade80", fontWeight: 500 }}>✓ Generation complete</span>
              </div>
            )}
          </div>

          {/* Right — generated image */}
          <GeneratedCard state={genState} model={submitted.model} prompt={submitted.prompt} />
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.18)", fontSize: 13 }}>
            <SparkleIcon />
            <p style={{ marginTop: 10 }}>Describe your UGC ad and hit send</p>
          </div>
        </div>
      )}

      {/* Input row */}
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
          ref={textRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Describe your UGC ad… e.g. 'A lifestyle shot of someone using a skincare product, warm tones, natural light'"
          rows={2}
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
        <div style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
          <ModelPicker value={model} onChange={setModel} />
          <button
            onClick={handleSend}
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

function UrlMode() {
  const [url, setUrl] = useState("");
  const [model, setModel] = useState("pro");
  const [stage, setStage] = useState("idle");
  const [submittedUrl, setSubmittedUrl] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [enhanceState, setEnhanceState] = useState("idle");
  const [genState, setGenState] = useState("idle");

  const MOCK_ENHANCED = "A vibrant, conversion-optimised UGC ad featuring authentic product interaction with warm natural lighting. Subject positioned in the left third, product highlight in foreground with soft bokeh background. Clean lifestyle aesthetic for social media performance.";

  const handleSend = () => {
    if (!url.trim()) return;
    setSubmittedUrl(url.trim());
    setUrl("");
    setStage("enhancing");
    setEnhanceState("loading");
    setTimeout(() => {
      setEnhanceState("done");
      setEnhancedPrompt(MOCK_ENHANCED);
    }, 2800);
  };

  const handleGenerate = (prompt) => {
    setStage("generating");
    setGenState("loading");
    setTimeout(() => setGenState("done"), 4000);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14 }}>
      {stage !== "idle" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, flex: 1, minHeight: 0, overflow: "auto" }}>
          {/* Box 1 — URL */}
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "12px 14px" }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 7, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.8, display: "flex", alignItems: "center", gap: 5 }}>
              <LinkIcon /> URL
            </div>
            <div style={{ fontSize: 12, color: "#60a5fa", wordBreak: "break-all", lineHeight: 1.5 }}>{submittedUrl}</div>
            <div style={{ marginTop: 8, height: 3, borderRadius: 2, background: "rgba(96,165,250,0.15)" }}>
              <div style={{ height: "100%", width: "100%", borderRadius: 2, background: "#60a5fa", opacity: 0.5 }} />
            </div>
          </div>

          {/* Box 2 — Enhanced prompt */}
          <EnhancedPromptCard
            state={enhanceState}
            enhanced={enhancedPrompt}
            onEnhancedSend={handleGenerate}
            model={model}
          />

          {/* Box 3 — Generated image */}
          <GeneratedCard state={genState} model={model} prompt={enhancedPrompt} url={submittedUrl} />
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.18)", fontSize: 13 }}>
            <LinkIcon />
            <p style={{ marginTop: 10 }}>Paste a product or landing page URL to generate a UGC ad</p>
          </div>
        </div>
      )}

      {/* Input */}
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 12,
          padding: "10px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <LinkIcon />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKey}
          placeholder="https://yourproduct.com/landing-page"
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#e2e8f0",
            fontSize: 13,
            fontFamily: "inherit",
            caretColor: "#a78bfa",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
          <ModelPicker value={model} onChange={setModel} />
          <button
            onClick={handleSend}
            disabled={!url.trim()}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: "none",
              background: url.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : "rgba(255,255,255,0.06)",
              color: url.trim() ? "#fff" : "rgba(255,255,255,0.25)",
              cursor: url.trim() ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.15s",
            }}
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function ImageToUGCMode() {
  const [uploadedImg, setUploadedImg] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [model, setModel] = useState("pro");
  const [stage, setStage] = useState("idle");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [enhanceState, setEnhanceState] = useState("idle");
  const [genState, setGenState] = useState("idle");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const MOCK_ENHANCED = "Transform this product image into a high-converting UGC ad. Enhance natural lighting, add lifestyle context, and optimise composition for vertical social format with authentic aesthetic.";

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedFile(file);
      setUploadedImg(e.target.result);
      setStage("enhancing");
      setEnhanceState("loading");
      setTimeout(() => {
        setEnhanceState("done");
        setEnhancedPrompt(MOCK_ENHANCED);
      }, 2800);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleGenerate = () => {
    setStage("generating");
    setGenState("loading");
    setTimeout(() => setGenState("done"), 4000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14 }}>
      {stage !== "idle" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, flex: 1, minHeight: 0, overflow: "auto" }}>
          {/* Box 1 — uploaded image */}
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,0.055)", display: "flex", alignItems: "center", gap: 6 }}>
              <ImageIcon />
              <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>Source image</span>
            </div>
            <div style={{ padding: 10 }}>
              <div style={{ borderRadius: 8, overflow: "hidden", aspectRatio: "4/3" }}>
                <img src={uploadedImg} alt="uploaded" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {uploadedFile && (
                <div style={{ marginTop: 8, fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{uploadedFile.name}</div>
              )}
            </div>
          </div>

          {/* Box 2 — Enhanced prompt */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <EnhancedPromptCard
              state={enhanceState}
              enhanced={enhancedPrompt}
              onEnhancedSend={handleGenerate}
              model={model}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px" }}>
              <ModelPicker value={model} onChange={(v) => setModel(v)} />
              <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.3)" }}>selected model</span>
            </div>
          </div>

          {/* Box 3 — Generated image */}
          <GeneratedCard state={genState} model={model} prompt={enhancedPrompt} uploadedImg={uploadedImg} />
        </div>
      ) : (
        /* Drop zone */
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            border: `1.5px dashed ${dragging ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.1)"}`,
            borderRadius: 14,
            cursor: "pointer",
            transition: "all 0.2s",
            background: dragging ? "rgba(167,139,250,0.04)" : "transparent",
          }}
        >
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => processFile(e.target.files[0])} />
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.3)" }}>
            <UploadIcon />
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", margin: 0, fontWeight: 500 }}>Drop an image or click to upload</p>
            <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.25)", marginTop: 4 }}>PNG, JPG, WebP · max 20MB</p>
          </div>
        </div>
      )}

      {/* Bottom model selector when idle */}
      {stage === "idle" && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Model</span>
          <ModelPicker value={model} onChange={setModel} />
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════
// ── MAIN PAGE ──
// ════════════════════════════════
const MODES = [
  { id: "prompt", label: "Prompt to UGC", icon: SparkleIcon, desc: "Describe your ad" },
  { id: "url", label: "URL to UGC", icon: LinkIcon, desc: "Paste a product URL" },
  { id: "image", label: "Image to UGC", icon: ImageIcon, desc: "Upload a product image" },
];

export default function ImageSpace() {
  const [mode, setMode] = useState(null);

  return (
    <div
      style={{
        height: "100vh",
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
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .mode-btn:hover { background: rgba(255,255,255,0.06) !important; border-color: rgba(255,255,255,0.12) !important; }
        .mode-btn:hover .mode-label { color: rgba(255,255,255,0.9) !important; }
        button:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 999px; }
      `}</style>

      {/* ── Header ── */}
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
            <h1 style={{ fontSize: 19, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>Image Space</h1>
          
          </div>
        </div>

        {/* Mode selector top-right */}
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

      {/* ── Body ── */}
      <div style={{ flex: 1, padding: "16px 24px 20px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {!mode ? (
          /* Landing — pick a mode */
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", marginBottom: 8 }}>
                Create a UGC Ad
              </h2>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", maxWidth: 360 }}>
                Choose how you want to generate your ad — from a prompt, a product URL, or an existing image.
              </p>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              {MODES.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "16px 18px",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(255,255,255,0.025)",
                      color: "rgba(255,255,255,0.75)",
                      cursor: "pointer",
                      width: 160,
                      textAlign: "left",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)";
                      e.currentTarget.style.background = "rgba(167,139,250,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.025)";
                    }}
                  >
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 3 }}>{m.label}</div>
                      <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>{m.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : mode === "prompt" ? (
          <PromptMode />
        ) : mode === "url" ? (
          <UrlMode />
        ) : (
          <ImageToUGCMode />
        )}
      </div>
    </div>
  );
}