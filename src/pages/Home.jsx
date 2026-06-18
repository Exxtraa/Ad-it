import { useState } from "react";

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

function MiniBar() {
  const bars = [30, 55, 40, 70, 50, 85, 65];

  return (
    <div
      style={{ display: "flex", alignItems: "flex-end", gap: 2.5, height: 28 }}
    >
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: 4,
            height: `${h}%`,
            borderRadius: 2,
            background: i === 6 ? "#a78bfa" : "rgba(167,139,250,0.25)",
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

const TABS = ["Overview", "Projects", "Insights"];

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

const BLOGS = [
  {
    id: 1,
    title: "How to write better UGC prompts for product ads",
    preview:
      "A practical framework for creating prompts that generate higher-converting ad creatives.",
    author: "Marketing Team",
    date: "This week",
    content:
      "Writing strong UGC prompts starts with specificity. Define the product, creator style, background, emotional tone, callout moments, and output format clearly. The best prompts usually combine product context, creator personality, visual direction, and conversion intent in one clean structure. For ad performance, include hooks, setting details, camera style, and target audience language so outputs feel less generic and more campaign-ready.",
  },
  {
    id: 2,
    title: "Why exported UGC needs platform-specific formatting",
    preview:
      "Small format changes can improve publishing speed and make creatives fit each platform better.",
    author: "Growth Team",
    date: "3 days ago",
    content:
      "Each social platform favors different aspect ratios, caption behavior, and visual pacing. A single exported creative often needs slight adjustments for reels, stories, shorts, and feed ads. Standardizing exports by platform reduces upload friction and avoids edits later in the workflow. This is especially useful for teams posting through connected automation tools.",
  },
];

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

const PROJECTS = [
  {
    id: 1,
    name: "GlowRoot Launch Ads",
    status: "Active",
    desc: "12 UGC creatives in production for paid social rollout.",
  },
  {
    id: 2,
    name: "FitLabs Creator Batch",
    status: "Review",
    desc: "Prompt revisions and export preparation for next campaign push.",
  },
  {
    id: 3,
    name: "NovaSkin Retargeting Set",
    status: "Planned",
    desc: "Short-form hooks and product comparison ads scheduled this week.",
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
  Active: { bg: "rgba(34,197,94,0.1)", color: "#86efac" },
  Review: { bg: "rgba(167,139,250,0.12)", color: "#c4b5fd" },
  Planned: { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.42)" },
};

function CompactPreviewRow({ item, onOpen, colors }) {
  return (
    <button
      onClick={() => onOpen(item)}
      style={{
        width: "100%",
        textAlign: "left",
        background: colors.softPanel,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: "10px 12px",
        cursor: "pointer",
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
        }}
      >
        <span>{item.author}</span>
        <span>{item.date}</span>
      </div>
    </button>
  );
}

function FullContentView({ item, onBack, colors, label }) {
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
        Back
      </button>

      <div
        style={{
          background: colors.panel,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 16,
          padding: 20,
          maxWidth: 900,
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

        <h1
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: colors.text,
            marginBottom: 10,
            lineHeight: 1.2,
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
          <span>{item.date}</span>
        </div>

        <div
          style={{
            fontSize: 14,
            lineHeight: 1.8,
            color: colors.textSoft,
            whiteSpace: "pre-wrap",
            maxWidth: 760,
          }}
        >
          {item.content}
        </div>
      </div>
    </div>
  );
}

export default function Home({ activeTab, setActiveTab, colors, onBrowseTasks }) {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);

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

  if (activeTab === "Projects") {
    return (
      <div style={{ padding: "26px 28px 28px" }}>
        <div style={{ marginBottom: 18 }}>
          <h1
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: colors.text,
              marginBottom: 8,
            }}
          >
            Projects
          </h1>
          <p style={{ fontSize: 12.5, color: colors.textMuted }}>
            Current UGC projects and campaign pipelines.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 18,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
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

        <div style={{ display: "grid", gap: 14, maxWidth: 900 }}>
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              style={{
                background: colors.panel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 16,
                padding: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  alignItems: "flex-start",
                  marginBottom: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: colors.text,
                      marginBottom: 4,
                    }}
                  >
                    {project.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12.5,
                      color: colors.textMuted,
                      lineHeight: 1.6,
                    }}
                  >
                    {project.desc}
                  </div>
                </div>

                <span
                  style={{
                    padding: "6px 9px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 700,
                    background: statusStyle[project.status].bg,
                    color: statusStyle[project.status].color,
                    whiteSpace: "nowrap",
                  }}
                >
                  {project.status}
                </span>
              </div>

              <MiniLine colors={colors} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "Insights") {
    return (
      <div style={{ padding: "26px 28px 28px" }}>
        <div style={{ marginBottom: 18 }}>
          <h1
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: colors.text,
              marginBottom: 8,
            }}
          >
            Insights
          </h1>
          <p style={{ fontSize: 12.5, color: colors.textMuted }}>
            Performance insights and deeper analytics.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 18,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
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

        <div
          style={{
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.24)",
            color: "#86efac",
            borderRadius: 16,
            padding: "20px 18px",
            maxWidth: 420,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          Coming Soon
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={{ padding: "22px 28px 0", flexShrink: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 16,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 19,
                fontWeight: 800,
                color: colors.text,
                marginBottom: 8,
              }}
            >
              Dashboard
            </h1>
            <p style={{ fontSize: 12.5, color: colors.textMuted }}>
              Overview of UGC performance, tasks, blogs, and founder updates.
            </p>
          </div>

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

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 14,
            flexWrap: "wrap",
          }}
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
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

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 12,
            marginBottom: 14,
          }}
        >
          {[
            { title: "UGC Created This Month", value: "124", extra: "+18 this week" },
            { title: "UGC Exported", value: "87", extra: "12 today" },
            { title: "Token Remaining", value: "2,460", extra: "Enough for current queue" },
            { title: "Posted UGC by Connecters", value: "39", extra: "Across linked platforms" },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: colors.panel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 14,
                padding: 12,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: colors.textMuted,
                  marginBottom: 6,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: colors.text,
                  marginBottom: 6,
                }}
              >
                {card.value}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "end",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 11, color: colors.textFaint }}>
                  {card.extra}
                </span>
                <MiniBar />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 410px",
          gap: 14,
          padding: "0 28px 22px",
          minHeight: 0,
        }}
      >
        <div
          style={{
            background: colors.panel,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: 16,
            overflow: "hidden",
            alignSelf: "start",
          }}
        >
          <div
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
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: colors.text,
              }}
            >
              Tasks
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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
                style={{
                  display: "inline-flex",
                  alignItems: "center",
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
            {TASKS.slice(0, 3).map((task) => (
              <div
                key={task.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.7fr 0.8fr 0.8fr 0.8fr 0.7fr",
                  gap: 10,
                  alignItems: "center",
                  padding: "10px 10px",
                  borderRadius: 12,
                  marginBottom: 6,
                  background: colors.softPanel,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: colors.text,
                      marginBottom: 3,
                    }}
                  >
                    {task.title}
                  </div>
                  <div style={{ fontSize: 11, color: colors.textMuted }}>
                    {task.client}
                  </div>
                </div>

                <span
                  style={{
                    justifySelf: "start",
                    padding: "5px 8px",
                    borderRadius: 999,
                    fontSize: 10.5,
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
                    fontSize: 10.5,
                    fontWeight: 700,
                    background: statusStyle[task.status].bg,
                    color: statusStyle[task.status].color,
                  }}
                >
                  {task.status}
                </span>

                <div style={{ fontSize: 11.5, color: colors.textMuted }}>
                  {task.time || task.due}
                </div>

                <div style={{ display: "flex", marginLeft: "auto" }}>
                  {task.avatars.map((avatar, i) => (
                    <div key={i} style={{ marginLeft: i === 0 ? 0 : -6 }}>
                      <Avatar letter={avatar} size={22} colors={colors} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gap: 14, alignSelf: "start" }}>
          <div
            style={{
              background: colors.panel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 16,
              padding: 12,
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

            <div style={{ display: "grid", gap: 8 }}>
              {BLOGS.slice(0, 2).map((blog) => (
                <CompactPreviewRow
                  key={blog.id}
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

            <div style={{ display: "grid", gap: 8 }}>
              {FOUNDER_MESSAGES.map((message) => (
                <CompactPreviewRow
                  key={message.id}
                  item={message}
                  onOpen={setSelectedMessage}
                  colors={colors}
                />
              ))}
            </div>
          </div>

         
        </div>
      </div>
    </>
  );
}