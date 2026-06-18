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

function Avatar({ letter, img, color, size = 26, colors }) {
  const palette = [
    "#a78bfa",
    "#67e8f9",
    "#f9a8d4",
    "#fb923c",
    "#4ade80",
    "#60a5fa",
  ];
  const bg = color || palette[letter?.charCodeAt(0) % palette.length];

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

const TASKS = [
  {
    id: 1,
    title: "Review final UGC creatives for beauty campaign",
    priority: "High",
    status: "In Progress",
    client: "GlowRoot",
    time: "2h 15m",
    avatars: ["O", "D"],
  },
  {
    id: 2,
    title: "Export creator ads for Meta and TikTok",
    priority: "Medium",
    status: "Todo",
    client: "NovaSkin",
    time: "3h 25m",
    avatars: ["S"],
  },
  {
    id: 3,
    title: "Prepare new prompt set for summer product launch",
    priority: "Medium",
    status: "Todo",
    client: "FitLabs",
    time: "4h 12m",
    avatars: ["D", "M"],
  },
];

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

export default function Task({ colors, onBack }) {
  return (
    <div style={{ padding: "26px 28px 28px" }}>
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
          Full task list for current UGC work.
        </p>
      </div>

      <div
        style={{
          background: colors.panel,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 16,
          overflow: "hidden",
          maxWidth: 980,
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
          {TASKS.map((task) => (
            <div
              key={task.id}
              style={{
                display: "grid",
                gridTemplateColumns: "1.7fr 0.8fr 0.8fr 0.8fr 0.7fr",
                gap: 12,
                alignItems: "center",
                padding: "12px 10px",
                borderRadius: 12,
                marginBottom: 6,
                background: colors.softPanel,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: colors.text,
                    marginBottom: 4,
                  }}
                >
                  {task.title}
                </div>
                <div style={{ fontSize: 11.5, color: colors.textMuted }}>
                  {task.client}
                </div>
              </div>

              <span
                style={{
                  justifySelf: "start",
                  padding: "5px 8px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  background: priorityStyle[task.priority].bg,
                  color: priorityStyle[task.priority].color,
                }}
              >
                {task.priority}
              </span>

              <span
                style={{
                  justifySelf: "start",
                  padding: "5px 8px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  background: statusStyle[task.status].bg,
                  color: statusStyle[task.status].color,
                }}
              >
                {task.status}
              </span>

              <div style={{ fontSize: 12, color: colors.textMuted }}>
                {task.time}
              </div>

              <div style={{ display: "flex", marginLeft: "auto" }}>
                {task.avatars.map((avatar, i) => (
                  <div key={i} style={{ marginLeft: i === 0 ? 0 : -6 }}>
                    <Avatar letter={avatar} size={24} colors={colors} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}