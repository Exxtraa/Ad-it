import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

function ArrowLeftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

function formatProjectDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString([], {
      day: "2-digit", month: "short", year: "numeric",
      hour: "numeric", minute: "2-digit",
    });
  } catch { return "—"; }
}

function getProjectStatusTone(status, colors) {
  const map = {
    draft:     { bg: colors.purpleSoft || "rgba(167,139,250,0.12)", color: colors.purpleText || "#c4b5fd" },
    active:    { bg: "rgba(34,197,94,0.1)",                          color: colors.greenLine || "#86efac" },
    review:    { bg: "rgba(167,139,250,0.12)",                       color: "#c4b5fd" },
    planned:   { bg: colors.softPanel,                               color: colors.textMuted },
    completed: { bg: "rgba(59,130,246,0.12)",                        color: "#93c5fd" },
  };
  return map[String(status || "").toLowerCase()] || { bg: colors.softPanel, color: colors.textMuted };
}

function getProjectPreviewAsset(project) {
  const gens = Array.isArray(project?.generations) ? project.generations : [];
  for (const gen of gens) {
    const asset = (gen.generation_assets || []).find(
      (a) => a?.public_url && (a.asset_type === "image" || a.asset_type === "thumbnail")
    );
    if (asset) return asset.public_url;
  }
  return "";
}

function ProjectCard({ project, onClick, colors }) {
  const tone = getProjectStatusTone(project.status, colors);
  const previewUrl = getProjectPreviewAsset(project);
  const generationsCount = Array.isArray(project.generations) ? project.generations.length : 0;

  return (
    <button
      onClick={() => onClick(project)}
      style={{
        textAlign: "left", background: colors.panel,
        border: `1px solid ${colors.cardBorder}`, borderRadius: 18,
        padding: 0, cursor: "pointer", overflow: "hidden", minWidth: 0,
      }}
    >
      <div style={{ aspectRatio: "16 / 9", background: colors.inputBg, borderBottom: `1px solid ${colors.border}`, overflow: "hidden" }}>
        {previewUrl ? (
          <img
            src={previewUrl} alt={project.name} loading="lazy"
            width="640" height="360"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: colors.textFaint, fontSize: 12, padding: 12, textAlign: "center" }}>
            No creative saved yet
          </div>
        )}
      </div>

      <div style={{ padding: 14, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start", marginBottom: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: colors.text, lineHeight: 1.4, minWidth: 0, wordBreak: "break-word" }}>
            {project.name}
          </div>
          <span style={{ padding: "5px 8px", borderRadius: 999, fontSize: 10.5, fontWeight: 700, background: tone.bg, color: tone.color, whiteSpace: "nowrap", flexShrink: 0 }}>
            {project.status || "draft"}
          </span>
        </div>

        <div style={{ fontSize: 12, color: colors.textMuted, lineHeight: 1.65, marginBottom: 10, wordBreak: "break-word" }}>
          {project.product_title || project.product_description || "Saved project details will appear here."}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", fontSize: 11, color: colors.textFaint }}>
          <span>{generationsCount} generations</span>
          <span>{formatProjectDate(project.created_at)}</span>
        </div>
      </div>
    </button>
  );
}

function ProjectDetail({ project, onBack, colors }) {
  const generations = Array.isArray(project?.generations) ? project.generations : [];
  const totalAssets = generations.reduce(
    (sum, gen) => sum + (Array.isArray(gen.generation_assets) ? gen.generation_assets.length : 0), 0
  );
  const tone = getProjectStatusTone(project?.status, colors);

  return (
    <div style={{ width: "100%", maxWidth: 1200 }}>
      <button
        onClick={onBack}
        style={{ display: "inline-flex", alignItems: "center", gap: 8, background: colors.panel, color: colors.textSoft, border: `1px solid ${colors.border}`, borderRadius: 10, padding: "9px 12px", cursor: "pointer", marginBottom: 18, fontWeight: 600 }}
      >
        <ArrowLeftIcon />
        Back to Projects
      </button>

      <div className="proj-detail-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.15fr) minmax(280px,0.85fr)", gap: 16, width: "100%", alignItems: "start" }}>
        {/* Left: project info */}
        <div style={{ background: colors.panel, border: `1px solid ${colors.cardBorder}`, borderRadius: 18, padding: "clamp(14px,2vw,20px)", minWidth: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
            <div style={{ minWidth: 0 }}>
              <h1 style={{ margin: 0, fontSize: "clamp(21px,3vw,28px)", lineHeight: 1.15, fontWeight: 800, color: colors.text, wordBreak: "break-word" }}>
                {project?.name || "Untitled Project"}
              </h1>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10, fontSize: 12, color: colors.textMuted }}>
                <span>Created {formatProjectDate(project?.created_at)}</span>
                <span>Updated {formatProjectDate(project?.updated_at)}</span>
              </div>
            </div>
            <span style={{ padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, background: tone.bg, color: tone.color, whiteSpace: "nowrap" }}>
              {project?.status || "draft"}
            </span>
          </div>

          <div className="proj-meta-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 10, marginBottom: 16 }}>
            {[
              { label: "Source Type", value: project?.source_type || "manual" },
              { label: "Generations",  value: String(generations.length) },
              { label: "Assets",       value: String(totalAssets) },
            ].map((item) => (
              <div key={item.label} style={{ background: colors.softPanel, border: `1px solid ${colors.border}`, borderRadius: 14, padding: "12px 13px", minWidth: 0 }}>
                <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 5 }}>{item.label}</div>
                <div style={{ fontSize: 13.5, color: colors.text, fontWeight: 700, wordBreak: "break-word" }}>{item.value}</div>
              </div>
            ))}
          </div>
          <div style={{ background: colors.panel, border: `1px solid ${colors.cardBorder}`, borderRadius: 18, padding: "14px", minWidth: 0, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: colors.text, marginBottom: 12 }}>Saved creatives</div>

            {generations.length === 0 ? (
              <div style={{ fontSize: 12.5, color: colors.textMuted }}>No creatives saved under this project yet.</div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 10 }}>
                {generations.flatMap((gen) =>
                  (gen.generation_assets || []).map((asset) => (
                    <div key={asset.id} style={{ background: colors.softPanel, border: `1px solid ${colors.border}`, borderRadius: 14, overflow: "hidden", minWidth: 0 }}>
                      {asset?.public_url ? (
                        <img src={asset.public_url} alt={gen.prompt || project?.name} loading="lazy" width="300" height="240"
                          style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", background: colors.inputBg }} />
                      ) : (
                        <div style={{ width: "100%", aspectRatio: "1/1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: colors.textFaint, background: colors.inputBg }}>
                          No preview
                        </div>
                      )}
                      <div style={{ padding: 10 }}>
                        <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 4, textTransform: "capitalize" }}>{asset.asset_type || "asset"}</div>
                        <div style={{ fontSize: 11.5, color: colors.textMuted, lineHeight: 1.5 }}>{formatProjectDate(asset.created_at)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: creatives + prompts */}
        <div style={{ display: "grid", gap: 16, alignSelf: "start", minWidth: 0 }}>
          

          <div style={{ background: colors.panel, border: `1px solid ${colors.cardBorder}`, borderRadius: 18, padding: "14px", minWidth: 0, overflow: "hidden" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: colors.text, marginBottom: 12 }}>Prompt history</div>

            {generations.length === 0 ? (
              <div style={{ fontSize: 12.5, color: colors.textMuted }}>Prompts will appear here once a generation is saved to this project.</div>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {generations.map((gen, i) => (
                  <div key={gen.id} style={{ background: colors.softPanel, border: `1px solid ${colors.border}`, borderRadius: 14, padding: "12px 13px", minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: colors.text }}>Generation {i + 1}</div>
                      <div style={{ fontSize: 11, color: colors.textFaint }}>{formatProjectDate(gen.created_at)}</div>
                    </div>
                    <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 6 }}>{gen.model || "Model not set"} · {gen.type || "image"}</div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.7, color: colors.textSoft, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                      {gen.prompt || "No prompt saved for this generation."}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ colors }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(() => {
    const params = new URLSearchParams(window.location.hash.split("?")[1] || "");
    return params.get("project") || null;
  });

  const selected = projects.find((p) => String(p.id) === String(selectedId)) || null;

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.get("/api/projects");
      const list = Array.isArray(data?.projects) ? data.projects : [];
      setProjects(list);
    } catch (err) {
      setError(err.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openProject = (project) => {
    const hash = `#projects?project=${project.id}`;
    window.history.pushState({ projectId: project.id }, "", hash);
    setSelectedId(project.id);
  };

  const closeProject = () => {
    window.history.pushState({}, "", "#projects");
    setSelectedId(null);
  };

  // Keep in sync with browser Back/Forward
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.hash.split("?")[1] || "");
      setSelectedId(params.get("project") || null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <>
      <style>{`
        .proj-detail-grid { display: grid; grid-template-columns: minmax(0,1.15fr) minmax(280px,0.85fr); gap: 16px; }
        .proj-meta-grid   { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 10px; }
        @media (max-width: 900px) {
          .proj-detail-grid { grid-template-columns: 1fr !important; }
          .proj-meta-grid   { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ padding: "clamp(16px,3vw,26px)", width: "100%", boxSizing: "border-box" }}>
        {selected ? (
          <ProjectDetail project={selected} onBack={closeProject} colors={colors} />
        ) : (
          <>
            <div style={{ marginBottom: 18 }}>
              <h1 style={{ fontSize: 19, fontWeight: 800, color: colors.text, marginBottom: 6 }}>Projects</h1>
              <p style={{ fontSize: 12.5, color: colors.textMuted }}>Open a project to view its creatives, prompts, and generation history.</p>
            </div>

            {error && (
              <div style={{ padding: 14, borderRadius: 14, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)", color: "#fca5a5", fontSize: 12.5, marginBottom: 16 }}>
                {error}
                <button onClick={load} style={{ marginLeft: 10, textDecoration: "underline", background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: 12 }}>Retry</button>
              </div>
            )}

            {loading ? (
              <div style={{ fontSize: 12.5, color: colors.textMuted }}>Loading projects...</div>
            ) : projects.length === 0 && !error ? (
              <div style={{ background: colors.panel, border: `1px solid ${colors.cardBorder}`, borderRadius: 16, padding: 18, maxWidth: 600, color: colors.textMuted, fontSize: 12.5 }}>
                No projects yet. Create your first project and saved generations will appear here.
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14, width: "100%" }}>
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} onClick={openProject} colors={colors} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}