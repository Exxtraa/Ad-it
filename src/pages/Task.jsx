import { useEffect, useState } from "react";
import { api } from "../lib/api";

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

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4h6v2" />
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
      {letter || "U"}
    </div>
  );
}

const priorityStyle = {
  High: { bg: "rgba(239,68,68,0.12)", color: "#fca5a5" },
  Medium: { bg: "rgba(234,179,8,0.1)", color: "#fde68a" },
  Low: { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" },
};

const statusStyle = {
  "In Progress": { bg: "rgba(139,92,246,0.12)", color: "#c4b5fd" },
  Todo: { bg: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.38)" },
  Done: { bg: "rgba(34,197,94,0.1)", color: "#86efac" },
};

function ResponsiveTaskItem({ task, colors, onDelete, onStatusChange }) {
  return (
    <div
      className="task-row"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.7fr) repeat(4, minmax(0, auto))",
        gap: 12,
        alignItems: "center",
        padding: "12px 10px",
        borderRadius: 12,
        marginBottom: 6,
        background: colors.softPanel,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: colors.text,
            marginBottom: 4,
            lineHeight: 1.45,
          }}
        >
          {task.title}
        </div>
        <div style={{ fontSize: 11.5, color: colors.textMuted }}>
          {task.client || ""}
        </div>
      </div>

      <span
        style={{
          justifySelf: "start",
          padding: "5px 8px",
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 700,
          background: priorityStyle[task.priority]?.bg || priorityStyle.Medium.bg,
          color: priorityStyle[task.priority]?.color || priorityStyle.Medium.color,
          whiteSpace: "nowrap",
        }}
      >
        {task.priority}
      </span>

      <select
        value={task.status}
        onChange={(e) => onStatusChange(task.id, e.target.value)}
        style={{
          justifySelf: "start",
          padding: "5px 8px",
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 700,
          background: statusStyle[task.status]?.bg || statusStyle.Todo.bg,
          color: statusStyle[task.status]?.color || statusStyle.Todo.color,
          whiteSpace: "nowrap",
          border: `1px solid ${colors.border}`,
          outline: "none",
        }}
      >
        <option value="Todo">Todo</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <div style={{ fontSize: 12, color: colors.textMuted, whiteSpace: "nowrap" }}>
        {task.time || "-"}
      </div>

      <div style={{ display: "flex", marginLeft: "auto", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex" }}>
          {(task.avatars || []).map((avatar, i) => (
            <div key={i} style={{ marginLeft: i === 0 ? 0 : -6 }}>
              <Avatar letter={avatar} size={24} colors={colors} />
            </div>
          ))}
        </div>

        <button
          onClick={() => onDelete(task.id)}
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            border: `1px solid ${colors.border}`,
            background: "transparent",
            color: colors.textMuted,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}

export default function Task({ colors, onBack }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [time, setTime] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await api.get("/api/tasks");
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async () => {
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

      setTasks((prev) => [data.task, ...prev]);
      setTitle("");
      setClient("");
      setTime("");
      setPriority("Medium");
      setStatus("Todo");
    } catch (err) {
      setError(err.message || "Failed to create task");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/api/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete task");
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const data = await api.patch(`/api/tasks/${id}`, { status: nextStatus });
      setTasks((prev) => prev.map((task) => (task.id === id ? data.task : task)));
    } catch (err) {
      setError(err.message || "Failed to update task");
    }
  };

  return (
    <div style={{ padding: "clamp(16px, 3vw, 26px)" }}>
      <style>{`
        @media (max-width: 760px) {
          .task-row {
            grid-template-columns: 1fr !important;
            align-items: flex-start !important;
            gap: 8px !important;
          }

          .task-page-head {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .task-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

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
        Back to Dashboard
      </button>

      <div style={{ marginBottom: 18 }}>
        <h1
          style={{
            fontSize: 19,
            fontWeight: 800,
            color: colors.text,
            marginBottom: 8,
          }}
        >
          All Tasks
        </h1>
        <p style={{ fontSize: 12.5, color: colors.textMuted }}>
          Create and manage your UGC work tasks.
        </p>
      </div>

      {/* <div
        style={{
          background: colors.panel,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 16,
          overflow: "hidden",
          maxWidth: 980,
          width: "100%",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            padding: "14px 16px",
            borderBottom: `1px solid ${colors.border}`,
            fontSize: 13,
            fontWeight: 700,
            color: colors.text,
          }}
        >
          Create Task
        </div>

        <div
          className="task-form-grid"
          style={{
            padding: 14,
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr auto",
            gap: 10,
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: 10,
              padding: "10px 12px",
              outline: "none",
            }}
          />

          <input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Client"
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: 10,
              padding: "10px 12px",
              outline: "none",
            }}
          />

          <input
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="2h 15m"
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: 10,
              padding: "10px 12px",
              outline: "none",
            }}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: 10,
              padding: "10px 12px",
              outline: "none",
            }}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: 10,
              padding: "10px 12px",
              outline: "none",
            }}
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <button
            onClick={handleCreateTask}
            disabled={saving || !title.trim()}
            style={{
              background: title.trim() ? "linear-gradient(135deg,#a78bfa,#7c3aed)" : colors.softPanel,
              color: title.trim() ? "#fff" : colors.textFaint,
              border: "none",
              borderRadius: 10,
              padding: "10px 14px",
              cursor: title.trim() ? "pointer" : "not-allowed",
              fontWeight: 700,
            }}
          >
            {saving ? "Saving..." : "Add"}
          </button>
        </div>
      </div> */}

      <div
        style={{
          background: colors.panel,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 16,
          overflow: "hidden",
          maxWidth: 980,
          width: "100%",
        }}
      >
        <div
          style={{
            padding: "14px 16px",
            borderBottom: `1px solid ${colors.border}`,
            fontSize: 13,
            fontWeight: 700,
            color: colors.text,
          }}
        >
          Tasks
        </div>

        <div style={{ padding: 10 }}>
          {error && (
            <div
              style={{
                marginBottom: 10,
                padding: "10px 12px",
                borderRadius: 10,
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.18)",
                color: "#fca5a5",
                fontSize: 12,
              }}
            >
              {error}
            </div>
          )}

          {loading ? (
            <div style={{ padding: 16, fontSize: 12.5, color: colors.textMuted }}>
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div style={{ padding: 16, fontSize: 12.5, color: colors.textMuted }}>
              No tasks yet. Create your first task above.
            </div>
          ) : (
            tasks.map((task) => (
              <ResponsiveTaskItem
                key={task.id}
                task={task}
                colors={colors}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}