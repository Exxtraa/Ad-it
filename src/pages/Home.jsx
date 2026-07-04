import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../lib/api";
import { MARKETING_BLOGS } from "../content/blogs/index.js";
import Projects from "./Projects";

// starter: 7 images only
// pro: 1000 credits | image=40 | video=300 → 25 images OR 2 videos + 10 images
// max: 500 credits | image=10 | video=25 → 50 images OR 10 videos + 25 images
const PLAN_CONFIG = {
  starter: { name: "Starter", credits: 7, imageCost: 1, videoCost: null },
  pro: { name: "Pro", credits: 1000, imageCost: 40, videoCost: 300 },
  max: { name: "Max", credits: 500, imageCost: 10, videoCost: 25 },
};

export function getPlanConfig(plan) {
  return PLAN_CONFIG[(plan || "starter").toLowerCase()] || PLAN_CONFIG.starter;
}

export function canGenerate(plan, usage, type) {
  const cfg = getPlanConfig(plan);
  const cost = type === "video" ? cfg.videoCost : cfg.imageCost;
  if (!cost) return { ok: false, reason: "Your plan does not support this generation type." };
  const used = usage?.usedCredits || 0;
  const remaining = Math.max(cfg.credits - used, 0);
  if (remaining < cost) return { ok: false, reason: "Not enough credits remaining." };
  return { ok: true, cost, remaining };
}

export function buildUsageSummary(plan, usage) {
  const cfg = getPlanConfig(plan);
  const used = usage?.usedCredits || 0;
  const remaining = Math.max(cfg.credits - used, 0);
  return {
    planName: cfg.name,
    credits: cfg.credits,
    usedCredits: used,
    remainingCredits: remaining,
    imageCount: usage?.imageCount || 0,
    videoCount: usage?.videoCount || 0,
    remainingImages: cfg.imageCost ? Math.floor(remaining / cfg.imageCost) : 0,
    remainingVideos: cfg.videoCost ? Math.floor(remaining / cfg.videoCost) : 0,
    supportsVideo: !!cfg.videoCost,
  };
}

const FOUNDER_MESSAGES = [
  {
    id: 1,
    title: "Weekly founder message: what we are improving next",
    preview:
      "This week we are focused on export speed, better connector posting flow, and prompt quality.",
    author: "Founder",
    date: "This week",
    content:
      "This week our main focus is reliability and speed. We are improving export flow, connector posting consistency, and prompt generation quality. We are also reviewing how users move from generation to publishing so the workflow feels tighter end to end. The goal is to reduce friction in daily usage and help teams launch campaigns faster.",
  },
];

const TABS = ["Overview", "Projects"];

const priorityStyle = {
  High: { bg: "rgba(239,68,68,0.12)", color: "#fca5a5" },
  Medium: { bg: "rgba(234,179,8,0.1)", color: "#fde68a" },
  Low: { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" },
};

const statusStyle = {
  "In Progress": { bg: "rgba(139,92,246,0.12)", color: "#c4b5fd" },
  Todo: { bg: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.38)" },
  Done: { bg: "rgba(34,197,94,0.1)", color: "#86efac" },
  Active: { bg: "rgba(34,197,94,0.1)", color: "#86efac" },
  Review: { bg: "rgba(167,139,250,0.12)", color: "#c4b5fd" },
  Planned: { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.42)" },
};

let homeBootstrapped = false;
let homeCachedData = {
  tasks: [],
  stats: {
    ugcCreatedThisMonth: 0,
    ugcExported: 0,
    postedByConnectors: 0,
    usage: null,
  },
  lastRefreshedAt: null,
};

function BellIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function RefreshIcon({ spinning }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transition: "transform 0.4s",
        transform: spinning ? "rotate(360deg)" : "rotate(0deg)",
      }}
    >
      <path d="M21 2v6h-6" />
      <path d="M3 12a9 9 0 0 1 15.55-6.36L21 8" />
      <path d="M3 22v-6h6" />
      <path d="M21 12a9 9 0 0 1-15.55 6.36L3 16" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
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

function Avatar({ letter, img, color, size = 26, colors }) {
  const palette = ["#a78bfa", "#67e8f9", "#f9a8d4", "#fb923c", "#4ade80", "#60a5fa"];
  const bg = color || palette[(letter?.charCodeAt(0) || 0) % palette.length];

  if (img) {
    return (
      <img
        src={img}
        alt=""
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          flexShrink: 0,
          border: `1.5px solid ${colors?.border || "rgba(255,255,255,0.08)"}`,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.38,
        fontWeight: 700,
        color: "#000",
        flexShrink: 0,
        border: `1.5px solid ${colors?.border || "rgba(255,255,255,0.06)"}`,
      }}
    >
      {letter}
    </div>
  );
}

function MiniBar({ colors }) {
  const bars = [30, 55, 40, 70, 50, 85, 65];
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2.5, height: 28 }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: `${h}%`,
            borderRadius: 2,
            background: i === 6 ? colors.purpleText || "#a78bfa" : colors.purpleSoft || "rgba(167,139,250,0.25)",
          }}
        />
      ))}
    </div>
  );
}

function MiniLine({ colors }) {
  return (
    <svg width="64" height="28" viewBox="0 0 64 28" fill="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colors.greenLine} stopOpacity="0.2" />
          <stop offset="100%" stopColor={colors.greenLine} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 24 L10 20 L22 16 L32 11 L44 7 L54 4 L64 2"
        stroke={colors.greenLine}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CreditBar({ used, total, colors }) {
  const pct = total > 0 ? Math.min((used / total) * 100, 100) : 0;
  const barColor = pct >= 90 ? "#ef4444" : pct >= 70 ? "#f59e0b" : colors.purpleText || "#a78bfa";

  return (
    <div style={{ marginTop: 6 }}>
      <div
        style={{
          height: 5,
          borderRadius: 999,
          background: colors.inputBg || "rgba(255,255,255,0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 999,
            background: barColor,
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

function CompactPreviewRow({ item, onOpen, colors }) {
  return (
    <button
      onClick={() => onOpen(item)}
      style={{
        width: "100%",
        minWidth: 0,
        textAlign: "left",
        background: colors.softPanel,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: "10px 12px",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontSize: 12.5,
          fontWeight: 700,
          color: colors.text,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          marginBottom: 4,
          maxWidth: "100%",
        }}
      >
        {item.title}
      </div>

      <div
        style={{
          fontSize: 11,
          color: colors.textFaint,
          display: "flex",
          justifyContent: "space-between",
          gap: 8,
          flexWrap: "wrap",
          minWidth: 0,
        }}
      >
        <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{item.author}</span>
        <span>{item.dateLabel || item.date}</span>
      </div>
    </button>
  );
}

function FullContentView({ item, onBack, colors, label }) {
  const paragraphs = Array.isArray(item.body)
    ? item.body
    : String(item.content || item.preview || "")
        .split("\n")
        .filter(Boolean);

  return (
    <div style={{ padding: "clamp(16px, 3vw, 26px)", width: "100%", boxSizing: "border-box" }}>
      <div style={{ width: "100%", maxWidth: 980 }}>
        <button
          onClick={onBack}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: colors.panel,
            color: colors.textSoft,
            border: `1px solid ${colors.border}`,
            borderRadius: 10,
            padding: "9px 12px",
            cursor: "pointer",
            marginBottom: 18,
            fontWeight: 600,
          }}
        >
          <ArrowLeftIcon />
          Back
        </button>

        <div
          style={{
            background: colors.panel,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: 16,
            padding: "clamp(14px, 2vw, 20px)",
            width: "100%",
            maxWidth: "100%",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "5px 9px",
              borderRadius: 999,
              background: "rgba(167,139,250,0.12)",
              color: "#c4b5fd",
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            {label}
          </div>

          {item.category && (
            <div
              style={{
                display: "inline-flex",
                marginLeft: 8,
                padding: "5px 9px",
                borderRadius: 999,
                background: colors.purpleSoft || "rgba(167,139,250,0.12)",
                color: colors.purpleText || "#c4b5fd",
                fontSize: 11,
                fontWeight: 700,
                marginBottom: 14,
              }}
            >
              {item.category}
            </div>
          )}

          <h1
            style={{
              fontSize: "clamp(20px, 4vw, 24px)",
              fontWeight: 800,
              color: colors.text,
              marginBottom: 10,
              lineHeight: 1.2,
              wordBreak: "break-word",
            }}
          >
            {item.title}
          </h1>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              fontSize: 12,
              color: colors.textMuted,
              marginBottom: 18,
            }}
          >
            <span>{item.author}</span>
            <span>{item.dateLabel || item.date}</span>
            {item.readTime && <span>{item.readTime}</span>}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
            {paragraphs.map((para, index) => (
              <p
                key={index}
                style={{
                  margin: 0,
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: colors.textSoft,
                  maxWidth: "100%",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResponsiveTaskRow({ task, colors }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.7fr) repeat(4, minmax(0, auto))",
        gap: 10,
        alignItems: "center",
        padding: "10px 10px",
        borderRadius: 12,
        marginBottom: 6,
        background: colors.softPanel,
      }}
      className="home-task-row"
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: colors.text,
            marginBottom: 3,
            lineHeight: 1.4,
            wordBreak: "break-word",
          }}
        >
          {task.title}
        </div>
        <div style={{ fontSize: 11, color: colors.textMuted }}>{task.client || "No client"}</div>
      </div>

      <span
        style={{
          justifySelf: "start",
          padding: "5px 8px",
          borderRadius: 999,
          fontSize: 10.5,
          fontWeight: 700,
          background: priorityStyle[task.priority]?.bg || priorityStyle.Medium.bg,
          color: priorityStyle[task.priority]?.color || priorityStyle.Medium.color,
          whiteSpace: "nowrap",
        }}
      >
        {task.priority}
      </span>

      <span
        style={{
          justifySelf: "start",
          padding: "5px 8px",
          borderRadius: 999,
          fontSize: 10.5,
          fontWeight: 700,
          background: statusStyle[task.status]?.bg || statusStyle.Todo.bg,
          color: statusStyle[task.status]?.color || statusStyle.Todo.color,
          whiteSpace: "nowrap",
        }}
      >
        {task.status}
      </span>

      <div style={{ fontSize: 11.5, color: colors.textMuted, whiteSpace: "nowrap" }}>{task.time || "-"}</div>

      <div style={{ display: "flex", marginLeft: "auto" }}>
        {(task.avatars || []).map((avatar, i) => (
          <div key={i} style={{ marginLeft: i === 0 ? 0 : -6 }}>
            <Avatar letter={avatar} size={22} colors={colors} />
          </div>
        ))}
      </div>
    </div>
  );
}

function AddTaskModal({ open, onClose, onCreated, colors }) {
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [time, setTime] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => firstInputRef.current?.focus(), 30);
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = async () => {
    if (!title.trim()) return;

    try {
      setSaving(true);
      setError("");

      const avatarLetter = (client?.trim()?.[0] || "U").toUpperCase();

      const data = await api.post("/api/tasks", {
        title: title.trim(),
        client: client.trim(),
        time: time.trim(),
        priority,
        status,
        avatars: [avatarLetter],
      });

      onCreated?.(data.task);

      setTitle("");
      setClient("");
      setTime("");
      setPriority("Medium");
      setStatus("Todo");
      onClose();
    } catch (err) {
      setError(err.message || "Failed to create task");
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    background: colors.inputBg || "rgba(255,255,255,0.05)",
    border: `1px solid ${colors.border}`,
    color: colors.text,
    borderRadius: 12,
    padding: "12px 14px",
    outline: "none",
    width: "100%",
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999,
        background: colors.overlayBg || "rgba(10,10,18,0.35)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Create task"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 620,
          borderRadius: 20,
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
              Create New Task
            </div>
            <div style={{ fontSize: 12, color: colors.textMuted }}>
              Add a task directly from your dashboard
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
          <input
            ref={firstInputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            style={inputStyle}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.9fr",
              gap: 12,
            }}
            className="modal-grid-2"
          >
            <input
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Client"
              style={inputStyle}
            />

            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="2h 15m"
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
            className="modal-grid-2"
          >
            <select value={priority} onChange={(e) => setPriority(e.target.value)} style={inputStyle}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value)} style={inputStyle}>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          {error && (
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
              {error}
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
            disabled={saving || !title.trim()}
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              border: "none",
              background: title.trim()
                ? colors.primaryBtnBg || "linear-gradient(135deg,#a78bfa,#7c3aed)"
                : colors.softPanel,
              color: title.trim() ? colors.primaryBtnText || "#fff" : colors.textFaint,
              cursor: title.trim() ? "pointer" : "not-allowed",
              fontWeight: 800,
            }}
          >
            {saving ? "Saving..." : "Save Task"}
          </button>
        </div>
      </div>
    </div>
  );
}

function getTabFromHash() {
  const hash = window.location.hash.replace("#", "");
  return hash.toLowerCase().startsWith("projects") ? "Projects" : "Overview";
}

export default function Home({ activeTab, setActiveTab, colors, onBrowseTasks }) {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [tasks, setTasks] = useState(homeCachedData.tasks);
  const [tasksLoading, setTasksLoading] = useState(!homeBootstrapped);
  const [tasksError, setTasksError] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);

  const [stats, setStats] = useState(homeCachedData.stats);
  const [statsLoading, setStatsLoading] = useState(!homeBootstrapped);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState(homeCachedData.lastRefreshedAt);

  const hasFetchedRef = useRef(homeBootstrapped);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState({ tab: "Overview" }, "", "#overview");
    } else {
      setActiveTab(getTabFromHash());
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onPopState = () => {
      setActiveTab(getTabFromHash());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [setActiveTab]);

  const goToTab = useCallback(
    (tab) => {
      const hash = tab === "Projects" ? "#projects" : "#overview";
      if (window.location.hash !== hash) {
        window.history.pushState({ tab }, "", hash);
      }
      setActiveTab(tab);
    },
    [setActiveTab]
  );

  const applyHomePayload = useCallback((nextTasks, nextStats, refreshedAt = new Date()) => {
    const safeTasks = Array.isArray(nextTasks) ? nextTasks : [];
    const safeStats = {
      ugcCreatedThisMonth: nextStats?.ugcCreatedThisMonth ?? 0,
      ugcExported: nextStats?.ugcExported ?? 0,
      postedByConnectors: nextStats?.postedByConnectors ?? 0,
      usage: nextStats?.usage ?? null,
    };

    homeCachedData = {
      tasks: safeTasks,
      stats: safeStats,
      lastRefreshedAt: refreshedAt,
    };

    homeBootstrapped = true;
    hasFetchedRef.current = true;

    setTasks(safeTasks);
    setStats(safeStats);
    setLastRefreshedAt(refreshedAt);
  }, []);

  const refreshHomeData = useCallback(
    async ({ silent = false, force = false } = {}) => {
      if (!force && hasFetchedRef.current && silent) return;

      try {
        setRefreshing(true);

        if (!silent) {
          setTasksLoading(true);
          setStatsLoading(true);
        }

        setTasksError("");

        const [taskData, statsData] = await Promise.allSettled([
          api.get("/api/tasks"),
          api.get("/api/dashboard/stats"),
        ]);

        const nextTasks =
          taskData.status === "fulfilled" ? taskData.value?.tasks || [] : homeCachedData.tasks;

        const nextStats =
          statsData.status === "fulfilled" ? statsData.value?.stats || {} : homeCachedData.stats;

        if (taskData.status === "rejected") {
          setTasksError(taskData.reason?.message || "Failed to load tasks");
        }

        applyHomePayload(nextTasks, nextStats, new Date());
      } finally {
        setRefreshing(false);
        setTasksLoading(false);
        setStatsLoading(false);
      }
    },
    [applyHomePayload]
  );

  useEffect(() => {
    if (hasFetchedRef.current) return;
    refreshHomeData({ silent: false, force: true });
  }, [refreshHomeData]);

  useEffect(() => {
    const handler = () => {
      refreshHomeData({ silent: true, force: true });
    };
    window.addEventListener("home:refresh", handler);
    return () => window.removeEventListener("home:refresh", handler);
  }, [refreshHomeData]);

  const usage = stats.usage;
  const tokenLabel = usage
    ? `${usage.remainingCredits} / ${usage.credits} credits`
    : statsLoading
      ? "..."
      : "—";

  const tokenSub = usage
    ? `${usage.remainingImages} images left${usage.supportsVideo ? ` · ${usage.remainingVideos} videos left` : ""}`
    : "Available in current balance";

  const kpiCards = [
    {
      title: "UGC Created This Month",
      value: statsLoading ? "..." : String(stats.ugcCreatedThisMonth),
      extra: "Images + videos generated",
    },
    {
      title: "UGC Exported",
      value: statsLoading ? "..." : String(stats.ugcExported),
      extra: "Images + videos downloaded",
    },
    {
      title: "Credits Remaining",
      value: statsLoading ? "..." : tokenLabel,
      extra: tokenSub,
      showBar: true,
    },
    {
      title: "Posted by Connectors",
      value: statsLoading ? "..." : String(stats.postedByConnectors),
      extra: "Sent via social connectors",
    },
  ];

  const tabNav = (
    <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
      {TABS.map((tab) => {
        const active = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => goToTab(tab)}
            style={{
              padding: "8px 12px",
              borderRadius: 999,
              border: "none",
              background: active ? colors.selectedBg : "transparent",
              color: active ? colors.selectedText : colors.textMuted,
              fontWeight: active ? 700 : 500,
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );

  if (selectedBlog) {
    return (
      <FullContentView
        item={selectedBlog}
        onBack={() => setSelectedBlog(null)}
        colors={colors}
        label="Blog"
      />
    );
  }

  if (selectedMessage) {
    return (
      <FullContentView
        item={selectedMessage}
        onBack={() => setSelectedMessage(null)}
        colors={colors}
        label="Founder Message"
      />
    );
  }

  return (
    <>
      <style>{`
        .home-main-grid {
          flex: 1;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(280px, 380px);
          gap: 14px;
          padding: 0 28px 22px;
          min-height: 0;
          width: 100%;
          box-sizing: border-box;
        }

        .home-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 14px;
          width: 100%;
        }

        .home-right-grid {
          display: grid;
          gap: 14px;
          align-self: start;
          min-width: 0;
          width: 100%;
          max-width: 100%;
        }

        .home-right-grid > div {
          min-width: 0;
          max-width: 100%;
          overflow: hidden;
          box-sizing: border-box;
        }

        @media (max-width: 1200px) {
          .home-main-grid {
            grid-template-columns: minmax(0, 1fr) minmax(260px, 320px);
          }
        }

        @media (max-width: 980px) {
          .home-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .home-main-grid {
            grid-template-columns: 1fr;
            padding: 0 20px 20px;
          }

          .home-right-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 760px) {
          .home-task-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
            gap: 8px !important;
          }

          .modal-grid-2 {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 640px) {
          .home-top-wrap {
            padding: 16px 16px 0 !important;
          }

          .home-main-grid {
            padding: 0 16px 16px !important;
            gap: 12px;
          }

          .home-kpi-grid {
            grid-template-columns: 1fr;
          }

          .home-right-grid {
            grid-template-columns: 1fr;
          }

          .home-head-row {
            flex-direction: column;
            align-items: stretch !important;
          }

          .home-task-header {
            flex-direction: column;
            align-items: stretch !important;
          }

          .home-task-actions {
            width: 100%;
            flex-wrap: wrap;
          }

          .home-task-actions > button {
            flex: 1;
          }
        }
      `}</style>

      <AddTaskModal
        open={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        onCreated={(task) => {
          setTasks((prev) => [task, ...prev]);
          window.dispatchEvent(new CustomEvent("home:refresh"));
        }}
        colors={colors}
      />

      <div className="home-top-wrap" style={{ padding: "25px 28px 0", flexShrink: 0 }}>
        <div
          className="home-head-row"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 16,
            gap: 12,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: 19, fontWeight: 800, color: colors.text, marginBottom: 8 }}>
              Dashboard
            </h1>
            <p style={{ fontSize: 12.5, color: colors.textMuted }}>
              Overview of UGC performance, tasks, blogs, founder updates, and projects.
              {lastRefreshedAt && (
                <span style={{ marginLeft: 8, opacity: 0.5 }}>
                  Last refreshed {new Date(lastRefreshedAt).toLocaleTimeString()}
                </span>
              )}
            </p>
          </div>

          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => refreshHomeData({ silent: false, force: true })}
              disabled={refreshing}
              title="Refresh dashboard"
              style={{
                border: `1px solid ${colors.border}`,
                background: colors.panel,
                color: colors.textSoft,
                borderRadius: 10,
                padding: "9px 12px",
                fontWeight: 600,
                cursor: refreshing ? "wait" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <RefreshIcon spinning={refreshing} />
              <span style={{ fontSize: 12 }}>{refreshing ? "Refreshing..." : "Refresh"}</span>
            </button>

            <button
              style={{
                border: `1px solid ${colors.border}`,
                background: colors.panel,
                color: colors.textSoft,
                borderRadius: 10,
                padding: "9px 12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <BellIcon />
            </button>
          </div>
        </div>

        {tabNav}

        {activeTab === "Overview" && (
          <div className="home-kpi-grid">
            {kpiCards.map((card) => (
              <div
                key={card.title}
                style={{
                  background: colors.panel,
                  border: `1px solid ${colors.cardBorder}`,
                  borderRadius: 14,
                  padding: 12,
                  minWidth: 0,
                }}
              >
                <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 6 }}>
                  {card.title}
                </div>

                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: colors.text,
                    marginBottom: 4,
                    wordBreak: "break-word",
                  }}
                >
                  {card.value}
                </div>

                {card.showBar && usage && <CreditBar used={usage.usedCredits} total={usage.credits} colors={colors} />}

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "end",
                    gap: 8,
                    marginTop: 6,
                  }}
                >
                  <span style={{ fontSize: 11, color: colors.textFaint }}>{card.extra}</span>
                  <MiniBar colors={colors} />
                </div>

                {card.showBar && usage && (
                  <div style={{ fontSize: 10, color: colors.textFaint, marginTop: 4 }}>
                    {usage.planName} plan · {usage.imageCount} img · {usage.videoCount} vid used
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {activeTab === "Projects" ? (
        <div style={{ padding: "0 28px 22px", width: "100%", boxSizing: "border-box" }}>
          <div style={{ width: "100%", minWidth: 0 }}>
            <Projects colors={colors} />
          </div>
        </div>
      ) : (
        <div className="home-main-grid">
          <div
            style={{
              background: colors.panel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 16,
              overflow: "hidden",
              alignSelf: "start",
              minWidth: 0,
            }}
          >
            <div
              className="home-task-header"
              style={{
                padding: "12px 14px",
                borderBottom: `1px solid ${colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: colors.text }}>
                Tasks
              </div>

              <div className="home-task-actions" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  onClick={onBrowseTasks}
                  style={{
                    padding: "7px 10px",
                    borderRadius: 10,
                    border: `1px solid ${colors.border}`,
                    background: colors.softPanel,
                    color: colors.textSoft,
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Browse All
                </button>

                <button
                  onClick={() => setShowTaskModal(true)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "7px 10px",
                    borderRadius: 10,
                    border: `1px solid ${colors.border}`,
                    background: colors.softPanel,
                    color: colors.textSoft,
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  <PlusIcon />
                  Add New Task
                </button>
              </div>
            </div>

            <div style={{ padding: 8 }}>
              {tasksError ? (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.18)",
                    color: "#fca5a5",
                    fontSize: 12,
                  }}
                >
                  {tasksError}
                </div>
              ) : tasksLoading ? (
                <div style={{ padding: 12, fontSize: 12, color: colors.textMuted }}>
                  Loading tasks...
                </div>
              ) : tasks.length === 0 ? (
                <div style={{ padding: 12, fontSize: 12, color: colors.textMuted }}>
                  No tasks yet. Create your first task.
                </div>
              ) : (
                tasks.slice(0, 3).map((task) => (
                  <ResponsiveTaskRow key={task.id} task={task} colors={colors} />
                ))
              )}
            </div>
          </div>

          <div className="home-right-grid">
            <div
              style={{
                background: colors.panel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 16,
                padding: 12,
                minWidth: 0,
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: colors.text,
                  marginBottom: 10,
                }}
              >
                New Blogs
              </div>

              <div style={{ display: "grid", gap: 8, minWidth: 0 }}>
                {MARKETING_BLOGS.slice(0, 2).map((blog) => (
                  <CompactPreviewRow
                    key={blog.slug}
                    item={blog}
                    onOpen={setSelectedBlog}
                    colors={colors}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                background: colors.panel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 16,
                padding: 12,
                minWidth: 0,
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: colors.text,
                  marginBottom: 10,
                }}
              >
                Weekly Founder Message
              </div>

              <div style={{ display: "grid", gap: 8, minWidth: 0 }}>
                {FOUNDER_MESSAGES.map((msg) => (
                  <CompactPreviewRow
                    key={msg.id}
                    item={msg}
                    onOpen={setSelectedMessage}
                    colors={colors}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}