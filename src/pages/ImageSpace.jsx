import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../lib/api";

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
function FolderPlusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      <path d="M12 11v6" />
      <path d="M9 14h6" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

// ── Spinner ──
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
            background: "rgba(167,139,250,0.85)",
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

function Skeleton({ w = "100%", h = 180, r = 10, colors }) {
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

const LOADING_TEXTS = [
  "Analysing your input…",
  "Building creative concept…",
  "Generating composition…",
  "Adding fine details…",
  "Almost there…",
];

function FadeText({ model, colors }) {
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
        color: colors.textMuted,
        textAlign: "center",
        transition: "opacity 0.4s",
        opacity: visible ? 1 : 0,
        lineHeight: 1.5,
        padding: "0 12px",
      }}
    >
      {LOADING_TEXTS[idx]}
      <br />
      <span style={{ color: colors.purpleText, fontWeight: 600 }}>{model}</span> model · please wait
    </div>
  );
}

const MODELS = [
  { id: "flux_schnell", label: "Flux Schnell", desc: "Fast generation" },
  { id: "flux_2_dev", label: "Flux 2 Dev", desc: "High quality" },
  { id: "gemini_flash_image", label: "Gemini Image", desc: "Google powered" },
];

function ModelPicker({ value, onChange, colors }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const fn = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const current = MODELS.find((m) => m.id === value) || MODELS[0];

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
          border: `1px solid ${colors.border}`,
          background: colors.softPanel,
          color: colors.textSoft,
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 500,
          transition: "all 0.12s",
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background:
              value === "flux_schnell"
                ? "#4ade80"
                : value === "flux_2_dev"
                ? "#a78bfa"
                : "#f9a8d4",
            flexShrink: 0,
          }}
        />
        {current.label}
        <ChevronIcon />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 6px)",
            left: 0,
            background: colors.panel,
            border: `1px solid ${colors.border}`,
            borderRadius: 9,
            overflow: "hidden",
            minWidth: 180,
            zIndex: 100,
            boxShadow: "0 8px 32px rgba(0,0,0,0.22)",
          }}
        >
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                onChange(m.id);
                setOpen(false);
              }}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 12px",
                background: value === m.id ? colors.purpleSoft : "transparent",
                border: "none",
                color: value === m.id ? colors.purpleText : colors.textMuted,
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: value === m.id ? 600 : 400,
                textAlign: "left",
                transition: "background 0.1s",
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background:
                    m.id === "flux_schnell"
                      ? "#4ade80"
                      : m.id === "flux_2_dev"
                      ? "#a78bfa"
                      : "#f9a8d4",
                }}
              />
              <span style={{ flex: 1 }}>{m.label}</span>
              <span style={{ fontSize: 11, color: colors.textFaint }}>{m.desc}</span>
              {value === m.id && <CheckIcon />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SaveToProjectModal({
  open,
  onClose,
  colors,
  projects,
  projectsLoading,
  projectsError,
  onReloadProjects,
  onSave,
}) {
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [newProjectName, setNewProjectName] = useState("");
  const [creatingProject, setCreatingProject] = useState(false);
  const [saving, setSaving] = useState(false);
  const [localError, setLocalError] = useState("");
  const firstRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => firstRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    if (projects[0]?.id && !selectedProjectId) setSelectedProjectId(String(projects[0].id));
  }, [open, projects, selectedProjectId]);

  if (!open) return null;

  const inputStyle = {
    background: colors.inputBg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    borderRadius: 12,
    padding: "12px 14px",
    outline: "none",
    width: "100%",
  };

  const handleCreateProject = async () => {
    if (!newProjectName.trim()) return;
    try {
      setCreatingProject(true);
      setLocalError("");
      const data = await api.post("/api/projects", {
        name: newProjectName.trim(),
        source_type: "manual",
        status: "draft",
      });
      const createdId = String(data?.project?.id || "");
      setNewProjectName("");
      await onReloadProjects?.();
      if (createdId) setSelectedProjectId(createdId);
    } catch (err) {
      setLocalError(err.message || "Failed to create project");
    } finally {
      setCreatingProject(false);
    }
  };

  const handleSave = async () => {
    if (!selectedProjectId) {
      setLocalError("Please select or create a project first.");
      return;
    }

    try {
      setSaving(true);
      setLocalError("");
      await onSave(selectedProjectId);
      onClose();
    } catch (err) {
      setLocalError(err.message || "Failed to save to project");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1200,
        background: colors.overlayBg || "rgba(10,10,18,0.35)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Save to project"
        style={{
          width: "100%",
          maxWidth: 620,
          borderRadius: 22,
          border: `1px solid ${colors.cardBorder || colors.border}`,
          background: colors.panel,
          boxShadow: "0 24px 80px rgba(0,0,0,0.25)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "14px 16px",
            borderBottom: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: colors.text, marginBottom: 4 }}>
              Save to Project
            </div>
            <div style={{ fontSize: 12, color: colors.textMuted }}>
              Create a new project or select an older project.
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              border: `1px solid ${colors.border}`,
              background: colors.softPanel,
              color: colors.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <XIcon />
          </button>
        </div>

        <div style={{ padding: 16, display: "grid", gap: 12 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: colors.text, marginBottom: 6 }}>
              Select older project
            </div>
            <select
              ref={firstRef}
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            {projectsLoading && <div style={{ marginTop: 6, fontSize: 11.5, color: colors.textFaint }}>Loading projects...</div>}
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: colors.text, marginBottom: 6 }}>
              Create new project
            </div>
            <div className="project-selector-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
              <input
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Enter new project name"
                style={inputStyle}
              />
              <button
                onClick={handleCreateProject}
                disabled={creatingProject || !newProjectName.trim()}
                style={{
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: "none",
                  background: newProjectName.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : colors.softPanel,
                  color: newProjectName.trim() ? "#fff" : colors.textFaint,
                  cursor: newProjectName.trim() ? "pointer" : "not-allowed",
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                {creatingProject ? "Creating..." : "Create"}
              </button>
            </div>
          </div>

          {(projectsError || localError) && (
            <div
              style={{
                padding: "10px 12px",
                borderRadius: 12,
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.18)",
                color: "#fca5a5",
                fontSize: 12,
              }}
            >
              {localError || projectsError}
            </div>
          )}
        </div>

        <div
          style={{
            padding: 16,
            borderTop: `1px solid ${colors.border}`,
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: `1px solid ${colors.border}`,
              background: colors.softPanel,
              color: colors.textSoft,
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
              color: "#fff",
              cursor: "pointer",
              fontWeight: 800,
            }}
          >
            {saving ? "Saving..." : "Save to Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

function GeneratedCard({
  state,
  model,
  prompt,
  result,
  colors,
  onOpenSaveModal,
  projectSaved,
  savingToProject,
}) {
  const [copied, setCopied] = useState(false);

  const imageUrl =
    result?.asset?.secure_url ||
    result?.asset?.asset_url ||
    result?.asset?.thumbnail_url ||
    result?.asset?.public_url ||
    null;

  const enhancedPrompt = result?.prompts?.enhanced || prompt;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(enhancedPrompt || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `ugc-ad-${Date.now()}.png`;
    a.click();
  };

  return (
    <div
      className="generated-card"
      style={{
        background: colors.softPanel,
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
      }}
    >
      <div
        className="card-header-row"
        style={{
          padding: "10px 12px",
          borderBottom: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>
          Generated image
        </span>
        <span
          style={{
            padding: "2px 7px",
            borderRadius: 5,
            background: colors.purpleSoft,
            color: colors.purpleText,
            fontSize: 10.5,
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {model?.toUpperCase()}
        </span>
      </div>

      <div style={{ padding: 12, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {state === "loading" && (
          <>
            <Skeleton h={200} colors={colors} />
            <Skeleton h={12} r={4} colors={colors} />
            <Skeleton h={12} r={4} w="70%" colors={colors} />
            <div
              style={{
                marginTop: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                padding: "8px 0",
              }}
            >
              <Spinner size={22} />
              <FadeText model={model?.charAt(0).toUpperCase() + model?.slice(1)} colors={colors} />
            </div>
          </>
        )}

        {state === "error" && (
          <div
            style={{
              height: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f87171",
              fontSize: 12,
            }}
          >
            Generation failed. Try again.
          </div>
        )}

        {state === "done" && imageUrl && (
          <>
            <div
              style={{
                borderRadius: 8,
                overflow: "hidden",
                background: colors.inputBg,
                aspectRatio: "4/3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${colors.border}`,
              }}
            >
              <img
                src={imageUrl}
                alt="Generated UGC ad"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  animation: "fadeIn 0.6s ease",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontSize: 11.5, color: colors.textFaint, lineHeight: 1.5, flex: 1, minWidth: 180 }}>
                {enhancedPrompt ? `${enhancedPrompt.slice(0, 120)}...` : "Prompt available"}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <button
                  onClick={onOpenSaveModal}
                  disabled={savingToProject}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 10px",
                    borderRadius: 8,
                    border: `1px solid ${projectSaved ? "rgba(74,222,128,0.25)" : colors.purpleBorder}`,
                    background: projectSaved ? "rgba(74,222,128,0.08)" : colors.purpleSoft,
                    color: projectSaved ? "#86efac" : colors.purpleText,
                    cursor: "pointer",
                    fontSize: 11.5,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  <FolderPlusIcon />
                  {savingToProject ? "Saving..." : projectSaved ? "Saved to Project" : "Make it to Project"}
                </button>
              </div>
            </div>

            <div className="generated-actions" style={{ display: "flex", gap: 6, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button
                onClick={copyPrompt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "5px 9px",
                  borderRadius: 6,
                  border: `1px solid ${colors.border}`,
                  background: "transparent",
                  color: colors.textMuted,
                  cursor: "pointer",
                  fontSize: 11.5,
                }}
              >
                <CopyIcon /> {copied ? "Copied" : "Copy prompt"}
              </button>
              <button
                onClick={handleDownload}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "5px 9px",
                  borderRadius: 6,
                  border: `1px solid ${colors.purpleBorder}`,
                  background: colors.purpleSoft,
                  color: colors.purpleText,
                  cursor: "pointer",
                  fontSize: 11.5,
                  fontWeight: 600,
                }}
              >
                <DownloadIcon /> Download
              </button>
            </div>
          </>
        )}

        {state === "idle" && (
          <div
            style={{
              height: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.textFaint,
              fontSize: 12,
            }}
          >
            Output will appear here
          </div>
        )}
      </div>
    </div>
  );
}

function EnhancedPromptCard({ state, enhanced, onEnhancedSend, colors }) {
  return (
    <div
      style={{
        background: colors.softPanel,
        border: `1px solid ${colors.cardBorder}`,
        borderRadius: 12,
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      <div
        className="card-header-row"
        style={{
          padding: "10px 12px",
          borderBottom: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          gap: 7,
        }}
      >
        <SparkleIcon />
        <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>
          AI enhanced prompt
        </span>
      </div>
      <div style={{ padding: 12 }}>
        {state === "loading" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Skeleton h={12} r={4} colors={colors} />
            <Skeleton h={12} r={4} colors={colors} />
            <Skeleton h={12} r={4} w="60%" colors={colors} />
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
              <Spinner size={16} />
              <span style={{ fontSize: 11, color: colors.textFaint }}>Enhancing your input…</span>
            </div>
          </div>
        ) : state === "done" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ fontSize: 12.5, color: colors.textSoft, lineHeight: 1.6, margin: 0 }}>
              {enhanced}
            </p>
            <div style={{ display: "flex", gap: 6, justifyContent: "flex-end", flexWrap: "wrap" }}>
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
          <div
            style={{
              height: 70,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.textFaint,
              fontSize: 12,
            }}
          >
            Enhanced prompt will appear here
          </div>
        )}
      </div>
    </div>
  );
}

function useProjectSaver() {
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsError, setProjectsError] = useState("");
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [savePayload, setSavePayload] = useState(null);
  const [savingToProject, setSavingToProject] = useState(false);
  const [projectSaved, setProjectSaved] = useState(false);

  const loadProjects = async () => {
    try {
      setProjectsLoading(true);
      setProjectsError("");
      const data = await api.get("/api/projects");
      setProjects(Array.isArray(data?.projects) ? data.projects : []);
    } catch (err) {
      setProjectsError(err.message || "Failed to load projects");
    } finally {
      setProjectsLoading(false);
    }
  };

  const openModalForResult = async (payload) => {
    setSavePayload(payload);
    setProjectSaved(false);
    await loadProjects();
    setSaveModalOpen(true);
  };

  const saveToProject = async (projectId) => {
    if (!savePayload) throw new Error("Nothing to save");

    try {
      setSavingToProject(true);
      await api.post("/api/projects/save-generation", {
        project_id: projectId,
        prompt: savePayload.prompt || "",
        type: savePayload.type || "image",
        model: savePayload.model || "",
        result: savePayload.result || null,
      });
      setProjectSaved(true);
      window.dispatchEvent(new CustomEvent("home:refresh"));
    } finally {
      setSavingToProject(false);
    }
  };

  return {
    projects,
    projectsLoading,
    projectsError,
    loadProjects,
    saveModalOpen,
    setSaveModalOpen,
    openModalForResult,
    saveToProject,
    savingToProject,
    projectSaved,
    setProjectSaved,
  };
}

function PromptMode({ colors }) {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("flux_schnell");
  const [steps] = useState(4);
  const [submitted, setSubmitted] = useState(null);
  const [genState, setGenState] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const textRef = useRef();

  const saver = useProjectSaver();

  const handleSend = async () => {
    if (!prompt.trim()) return;

    const cleanPrompt = prompt.trim();

    setSubmitted({ prompt: cleanPrompt, model });
    setPrompt("");
    setGenState("loading");
    setResult(null);
    setError(null);
    saver.setProjectSaved(false);

    try {
      const data = await api.post("/api/generate", {
        prompt: cleanPrompt,
        model_key: model,
        steps,
        project_id: null,
      });

      setResult(data);
      setGenState("done");
      window.dispatchEvent(new CustomEvent("home:refresh"));
    } catch (err) {
      setError(err.message);
      setGenState("error");
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14, minHeight: 0 }}>
        {submitted ? (
          <div
            className="prompt-results-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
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
                  padding: "12px 14px",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: colors.textFaint,
                    marginBottom: 6,
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: 0.8,
                  }}
                >
                  Your prompt
                </div>
                <p style={{ fontSize: 13, color: colors.textSoft, lineHeight: 1.6, margin: 0, wordBreak: "break-word" }}>
                  {submitted.prompt}
                </p>
              </div>

              {genState === "loading" && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "10px 14px",
                    background: colors.softPanel,
                    border: `1px solid ${colors.border}`,
                    borderRadius: 12,
                  }}
                >
                  <Spinner size={18} />
                  <span style={{ fontSize: 12, color: colors.textMuted }}>
                    Generating with {submitted.model}...
                  </span>
                </div>
              )}

              {genState === "error" && (
                <div
                  style={{
                    padding: "10px 14px",
                    background: "rgba(220,38,38,0.06)",
                    border: "1px solid rgba(220,38,38,0.2)",
                    borderRadius: 12,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#f87171", fontWeight: 500 }}>
                    Error: {error}
                  </span>
                </div>
              )}

              {genState === "done" && (
                <div
                  style={{
                    padding: "10px 14px",
                    background: "rgba(74,222,128,0.06)",
                    border: "1px solid rgba(74,222,128,0.15)",
                    borderRadius: 12,
                  }}
                >
                  <span style={{ fontSize: 12, color: colors.greenLine, fontWeight: 500 }}>
                    Generation complete
                  </span>
                </div>
              )}
            </div>

            <GeneratedCard
              state={genState}
              model={submitted.model}
              prompt={submitted.prompt}
              result={result}
              colors={colors}
              onOpenSaveModal={() =>
                saver.openModalForResult({
                  prompt: submitted.prompt,
                  model: submitted.model,
                  type: "image",
                  result,
                })
              }
              projectSaved={saver.projectSaved}
              savingToProject={saver.savingToProject}
            />
          </div>
        ) : (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0 }}>
            <div style={{ textAlign: "center", color: colors.textFaint, fontSize: 13, padding: "0 12px" }}>
              <SparkleIcon />
              <p style={{ marginTop: 10 }}>Describe your UGC ad and hit send</p>
            </div>
          </div>
        )}

        <div
          className="bottom-input-bar prompt-input-bar"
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
            ref={textRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Describe your UGC ad e.g. A lifestyle shot of someone using a skincare product..."
            rows={2}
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
          <div className="input-bar-actions" style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
            <ModelPicker value={model} onChange={setModel} colors={colors} />
            <button
              onClick={handleSend}
              disabled={!prompt.trim() || genState === "loading"}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "none",
                background: prompt.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : colors.softPanel,
                color: prompt.trim() ? "#fff" : colors.textFaint,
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

      <SaveToProjectModal
        open={saver.saveModalOpen}
        onClose={() => saver.setSaveModalOpen(false)}
        colors={colors}
        projects={saver.projects}
        projectsLoading={saver.projectsLoading}
        projectsError={saver.projectsError}
        onReloadProjects={saver.loadProjects}
        onSave={saver.saveToProject}
      />
    </>
  );
}

function UrlMode({ colors }) {
  const [url, setUrl] = useState("");
  const [model, setModel] = useState("flux_schnell");
  const [stage, setStage] = useState("idle");
  const [submittedUrl, setSubmittedUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const saver = useProjectSaver();

  const handleSend = async () => {
    if (!url.trim()) return;

    const cleanUrl = url.trim();

    setSubmittedUrl(cleanUrl);
    setUrl("");
    setStage("generating");
    setResult(null);
    setError(null);
    saver.setProjectSaved(false);

    try {
      const data = await api.post("/api/url-to-ugc", {
        url: cleanUrl,
        model_key: model,
        steps: 4,
        project_id: null,
      });

      setResult(data);
      setStage("done");
      window.dispatchEvent(new CustomEvent("home:refresh"));
    } catch (err) {
      setError(err.message);
      setStage("error");
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14, minHeight: 0 }}>
        {stage !== "idle" ? (
          <div className="triple-results-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, flex: 1, minHeight: 0, overflow: "auto" }}>
            <div style={{ background: colors.softPanel, border: `1px solid ${colors.cardBorder}`, borderRadius: 12, padding: "12px 14px", minWidth: 0 }}>
              <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 7, fontWeight: 500, textTransform: "uppercase", letterSpacing: 0.8, display: "flex", alignItems: "center", gap: 5 }}>
                <LinkIcon /> URL
              </div>
              <div style={{ fontSize: 12, color: "#60a5fa", wordBreak: "break-all", lineHeight: 1.5 }}>{submittedUrl}</div>

              {result?.productInfo && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: 11, color: colors.textFaint, fontWeight: 500, marginBottom: 4 }}>
                    Extracted product
                  </div>
                  <div style={{ fontSize: 12, color: colors.textSoft, lineHeight: 1.6 }}>
                    <strong>{result.productInfo.productName}</strong>
                    {result.productInfo.brand ? ` · ${result.productInfo.brand}` : ""}
                  </div>
                  {result.productInfo.price && (
                    <div style={{ fontSize: 11, color: colors.textFaint, marginTop: 3 }}>
                      {result.productInfo.currency} {result.productInfo.price}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
              {result?.prompts?.enhanced && (
                <div style={{ background: colors.softPanel, border: `1px solid ${colors.cardBorder}`, borderRadius: 12, overflow: "hidden", minWidth: 0 }}>
                  <div className="card-header-row" style={{ padding: "10px 12px", borderBottom: `1px solid ${colors.border}`, display: "flex", alignItems: "center", gap: 7 }}>
                    <SparkleIcon />
                    <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>AI enhanced prompt</span>
                  </div>
                  <div style={{ padding: 12 }}>
                    <p style={{ fontSize: 12.5, color: colors.textSoft, lineHeight: 1.6, margin: 0 }}>
                      {result.prompts.enhanced}
                    </p>
                  </div>
                </div>
              )}

              {(stage === "generating" || stage === "error") && !result && (
                <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 14px", background: colors.softPanel, border: `1px solid ${colors.border}`, borderRadius: 12 }}>
                  {stage === "generating" ? (
                    <>
                      <Spinner size={18} />
                      <span style={{ fontSize: 12, color: colors.textMuted }}>Extracting & generating...</span>
                    </>
                  ) : (
                    <span style={{ fontSize: 12, color: "#f87171" }}>Error: {error}</span>
                  )}
                </div>
              )}
            </div>

            <GeneratedCard
              state={stage === "done" ? "done" : stage === "error" ? "error" : "loading"}
              model={model}
              prompt={result?.prompts?.enhanced || submittedUrl || ""}
              result={result}
              colors={colors}
              onOpenSaveModal={() =>
                saver.openModalForResult({
                  prompt: result?.prompts?.enhanced || submittedUrl || "",
                  model,
                  type: "image",
                  result,
                })
              }
              projectSaved={saver.projectSaved}
              savingToProject={saver.savingToProject}
            />
          </div>
        ) : (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 0 }}>
            <div style={{ textAlign: "center", color: colors.textFaint, fontSize: 13, padding: "0 12px" }}>
              <LinkIcon />
              <p style={{ marginTop: 10 }}>Paste a product or landing page URL to generate a UGC ad</p>
            </div>
          </div>
        )}

        <div className="bottom-input-bar url-input-bar" style={{ background: colors.inputBg, border: `1px solid ${colors.border}`, borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span style={{ color: colors.textMuted }}><LinkIcon /></span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKey}
            placeholder="https://yourproduct.com/landing-page"
            style={{ flex: 1, minWidth: 0, background: "transparent", border: "none", outline: "none", color: colors.text, fontSize: 13, fontFamily: "inherit", caretColor: "#a78bfa" }}
          />
          <div className="input-bar-actions" style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
            <ModelPicker value={model} onChange={setModel} colors={colors} />
            <button
              onClick={handleSend}
              disabled={!url.trim() || stage === "generating"}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                border: "none",
                background: url.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : colors.softPanel,
                color: url.trim() ? "#fff" : colors.textFaint,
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

      <SaveToProjectModal
        open={saver.saveModalOpen}
        onClose={() => saver.setSaveModalOpen(false)}
        colors={colors}
        projects={saver.projects}
        projectsLoading={saver.projectsLoading}
        projectsError={saver.projectsError}
        onReloadProjects={saver.loadProjects}
        onSave={saver.saveToProject}
      />
    </>
  );
}

function ImageToUGCMode({ colors }) {
  const [uploadedImg, setUploadedImg] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [model, setModel] = useState("flux_schnell");
  const [stage, setStage] = useState("idle");
  const [enhancedPrompt, setEnhancedPrompt] = useState(null);
  const [enhanceState, setEnhanceState] = useState("idle");
  const [genState, setGenState] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const saver = useProjectSaver();

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image")) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      setUploadedFile(file);
      setUploadedImg(e.target.result);
      setStage("enhancing");
      setEnhanceState("loading");
      setError(null);

      try {
        const base64 = e.target.result.split(",")[1];
        const data = await api.post("/api/enhance-prompt", {
          image_base64: base64,
          model_key: model,
        });

        setEnhancedPrompt(data.enhanced_prompt || data.prompt || "");
        setEnhanceState("done");
      } catch {
        setEnhancedPrompt(
          "Transform this product image into a high-converting UGC ad. Enhance natural lighting, add lifestyle context, and optimise composition for vertical social format."
        );
        setEnhanceState("done");
      }
    };

    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const handleGenerate = async (promptToUse) => {
    const finalPrompt = promptToUse || enhancedPrompt;
    if (!finalPrompt || !uploadedImg) return;

    setStage("generating");
    setGenState("loading");
    setResult(null);
    setError(null);
    saver.setProjectSaved(false);

    try {
      const base64 = uploadedImg.split(",")[1];
      const data = await api.post("/api/generate", {
        prompt: finalPrompt,
        model_key: model,
        steps: 4,
        reference_image_base64: base64,
        project_id: null,
      });

      setResult(data);
      setGenState("done");
      setStage("done");
      window.dispatchEvent(new CustomEvent("home:refresh"));
    } catch (err) {
      setError(err.message);
      setGenState("error");
      setStage("error");
    }
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14, minHeight: 0 }}>
        {stage !== "idle" ? (
          <div className="triple-results-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, flex: 1, minHeight: 0, overflow: "auto" }}>
            <div style={{ background: colors.softPanel, border: `1px solid ${colors.cardBorder}`, borderRadius: 12, overflow: "hidden", minWidth: 0 }}>
              <div className="card-header-row" style={{ padding: "10px 12px", borderBottom: `1px solid ${colors.border}`, display: "flex", alignItems: "center", gap: 6 }}>
                <ImageIcon />
                <span style={{ fontSize: 11.5, color: colors.textMuted, fontWeight: 500 }}>Source image</span>
              </div>
              <div style={{ padding: 10 }}>
                <div style={{ borderRadius: 8, overflow: "hidden", aspectRatio: "4/3" }}>
                  <img src={uploadedImg} alt="uploaded" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                {uploadedFile && (
                  <div style={{ marginTop: 8, fontSize: 11, color: colors.textFaint, wordBreak: "break-word" }}>
                    {uploadedFile.name}
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
              <EnhancedPromptCard
                state={enhanceState}
                enhanced={enhancedPrompt}
                onEnhancedSend={handleGenerate}
                colors={colors}
              />
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", flexWrap: "wrap" }}>
                <ModelPicker value={model} onChange={setModel} colors={colors} />
                <span style={{ fontSize: 11.5, color: colors.textFaint }}>selected model</span>
              </div>
            </div>

            <GeneratedCard
              state={genState}
              model={model}
              prompt={enhancedPrompt}
              result={result}
              colors={colors}
              onOpenSaveModal={() =>
                saver.openModalForResult({
                  prompt: enhancedPrompt || "",
                  model,
                  type: "image",
                  result,
                })
              }
              projectSaved={saver.projectSaved}
              savingToProject={saver.savingToProject}
            />
          </div>
        ) : (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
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
              border: `1.5px dashed ${dragging ? colors.purpleBorder : colors.border}`,
              borderRadius: 14,
              cursor: "pointer",
              transition: "all 0.2s",
              background: dragging ? colors.purpleSoft : "transparent",
              padding: 18,
              minHeight: 0,
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => processFile(e.target.files[0])}
            />
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: colors.softPanel,
                border: `1px solid ${colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: colors.textMuted,
              }}
            >
              <UploadIcon />
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 13, color: colors.textSoft, margin: 0, fontWeight: 500 }}>
                Drop an image or click to upload
              </p>
              <p style={{ fontSize: 11.5, color: colors.textFaint, marginTop: 4 }}>
                PNG, JPG, WebP — max 20MB
              </p>
            </div>
          </div>
        )}

        {stage === "idle" && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, color: colors.textFaint }}>Model</span>
            <ModelPicker value={model} onChange={setModel} colors={colors} />
          </div>
        )}
      </div>

      <SaveToProjectModal
        open={saver.saveModalOpen}
        onClose={() => saver.setSaveModalOpen(false)}
        colors={colors}
        projects={saver.projects}
        projectsLoading={saver.projectsLoading}
        projectsError={saver.projectsError}
        onReloadProjects={saver.loadProjects}
        onSave={saver.saveToProject}
      />
    </>
  );
}

const MODES = [
  { id: "prompt", label: "Prompt to UGC", icon: SparkleIcon, desc: "Describe your ad" },
  { id: "url", label: "URL to UGC", icon: LinkIcon, desc: "Paste a product URL" },
  { id: "image", label: "Image to UGC", icon: ImageIcon, desc: "Upload a product image" },
];

export default function ImageSpace({ theme, colors }) {
  const [mode, setMode] = useState(null);

  const bodyBg = useMemo(() => colors.bg || "transparent", [colors.bg]);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", minHeight: 0, background: bodyBg }}>
      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes fadeIn { from{opacity:0;transform:scale(.985)} to{opacity:1;transform:scale(1)} }

        .image-space-header {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding:16px 18px;
          border-bottom:1px solid ${colors.border};
          flex-wrap:wrap;
        }

        .mode-nav {
          display:flex;
          gap:8px;
          flex-wrap:wrap;
        }

        .image-space-body {
          flex:1;
          min-height:0;
          display:flex;
          flex-direction:column;
          padding:16px 18px 18px;
          gap:14px;
        }

        .mode-select-grid {
          width:100%;
          max-width:860px;
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:12px;
        }

        @media (max-width: 980px) {
          .triple-results-grid {
            grid-template-columns: 1fr !important;
          }

          .prompt-results-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 720px) {
          .image-space-header {
            padding: 14px;
          }

          .image-space-body {
            padding: 14px;
          }

          .mode-select-grid {
            grid-template-columns: 1fr !important;
          }

          .image-space-title {
            font-size: 17px !important;
          }

          .mode-nav button {
            width: 100%;
            justify-content: center;
          }

          .prompt-input-bar textarea {
            width: 100%;
            min-height: 72px;
          }

          .url-input-bar {
            flex-wrap: wrap;
          }

          .url-input-bar input {
            width: 100%;
            min-width: 100%;
          }

          .generated-actions {
            justify-content: stretch !important;
          }

          .generated-actions button {
            flex: 1 1 100%;
            justify-content: center;
          }

          .card-header-row {
            flex-wrap: wrap;
          }

          .project-selector-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <header className="image-space-header">
        <h1
          className="image-space-title"
          style={{ fontSize: 19, fontWeight: 700, color: colors.text, letterSpacing: "-0.01em" }}
        >
          Image Space
        </h1>

        <div className="mode-nav">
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

      <div className="image-space-body">
        {!mode ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, minHeight: 0 }}>
            <div style={{ textAlign: "center", padding: "0 12px" }}>
              <h2
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: colors.text,
                  letterSpacing: "-0.02em",
                  marginBottom: 8,
                }}
              >
                Create a UGC Ad
              </h2>
              <p style={{ fontSize: 13, color: colors.textMuted, maxWidth: 360 }}>
                Choose how you want to generate your ad — from a prompt, a product URL, or an existing image.
              </p>
            </div>

            <div className="mode-select-grid">
              {MODES.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    className="mode-select-card"
                    onClick={() => setMode(m.id)}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "16px 18px",
                      borderRadius: 12,
                      border: `1px solid ${colors.border}`,
                      background: colors.softPanel,
                      color: colors.textSoft,
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.purpleBorder;
                      e.currentTarget.style.background = colors.purpleSoft;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.border;
                      e.currentTarget.style.background = colors.softPanel;
                    }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 8,
                        background: colors.inputBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 3 }}>
                        {m.label}
                      </div>
                      <div style={{ fontSize: 11.5, color: colors.textFaint, lineHeight: 1.4 }}>
                        {m.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : mode === "prompt" ? (
          <PromptMode colors={colors} />
        ) : mode === "url" ? (
          <UrlMode colors={colors} />
        ) : (
          <ImageToUGCMode colors={colors} />
        )}
      </div>
    </div>
  );
}