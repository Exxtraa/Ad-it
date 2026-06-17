import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../lib/supabase";
// import Home from "./Home";
import ImageSpace from "./ImageSpace";
import VideoSpace from "./VideoSpace";
import MarketingBlog from "./MarketingBlog";
import ReportIssue from "./ReportIssue";
import AiAdTemplate from "./AiAdTemplate";
import Settings from "./Settings";
import SocialConnectors from "./SocialConnectors";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

const SIDEBAR_LINKS = [
  { icon: HomeIcon, label: "Dashboard", path: "dashboard" },
  { icon: InboxIcon, label: "Image Space", path: "image-space", badge: 10 },
  { icon: TaskIcon, label: "Video Space", path: "video-space", badge: 10 },
  { icon: UsersIcon, label: "Social Connecters", path: "social-connectors" },
];

const SIDEBAR_OTHER = [
  { icon: DocIcon, label: "Ai Ad Templates", path: "ai-ad-templates" },
  { icon: InboxIcon, label: "Marketing Blog", path: "marketing-blog" },
  { icon: ChatIcon, label: "Report Issue", path: "report-issue" },
  { icon: GearIcon, label: "Settings", path: "settings" },
];

const TABS = ["Overview", "Team", "Projects", "Insights"];

const TASKS = [
  {
    id: 1,
    title: "Review final UI assets for marketing website",
    priority: "High",
    status: "In Progress",
    client: "LumenForge",
    time: "2h 15m",
    comments: 3,
    attachments: 0,
    avatars: ["O", "D"],
  },
  {
    id: 2,
    title: "Oversee copy refinement for integration pages",
    priority: "Medium",
    status: "Todo",
    client: "NebulaCart",
    time: "3h 25m",
    comments: 1,
    attachments: 2,
    avatars: ["S"],
  },
  {
    id: 3,
    title: "Plan and delegate onboarding flow wireframes",
    priority: "Medium",
    status: "Todo",
    client: "EchoSuite",
    time: "4h 12m",
    comments: 0,
    attachments: 0,
    avatars: ["D", "M"],
  },
  {
    id: 4,
    title: "Client left some comments on the latest revision",
    priority: "Low",
    status: "Todo",
    client: "ArkFlow",
    time: null,
    comments: 2,
    attachments: 1,
    due: "No due date",
    avatars: ["F"],
  },
];

const TEAM = [
  { name: "Olivia Bennett", role: "Designer", pct: 72, color: "#a78bfa" },
  { name: "Daniel Morgan", role: "Developer", pct: 55, color: "#67e8f9" },
  { name: "Sophie Kim", role: "PM", pct: 88, color: "#f9a8d4" },
];

const RECENT = [
  {
    name: "Olivia Bennett",
    text: "Thomas Davidson mentioned you in a comment",
    color: "#a78bfa",
    time: "2m ago",
  },
  {
    name: "Michael Tems",
    text: "Sophie left some feedback on the prototype",
    color: "#67e8f9",
    time: "1h ago",
  },
];

function getThemeColors(theme) {
  return theme === "light"
    ? {
        bg: "#f6f6f7",
        sidebar: "#ffffff",
        panel: "#ffffff",
        softPanel: "rgba(0,0,0,0.025)",
        border: "rgba(0,0,0,0.08)",
        text: "#0b0b0c",
        textSoft: "rgba(0,0,0,0.72)",
        textMuted: "rgba(0,0,0,0.45)",
        textFaint: "rgba(0,0,0,0.28)",
        hover: "rgba(0,0,0,0.045)",
        selectedBg: "#000000",
        selectedText: "#ffffff",
        inputBg: "rgba(0,0,0,0.03)",
        cardBorder: "rgba(0,0,0,0.08)",
        purpleSoft: "rgba(167,139,250,0.12)",
        purpleBorder: "rgba(167,139,250,0.2)",
        purpleText: "#7c3aed",
        greenLine: "#22c55e",
      }
    : {
        bg: "#0a0a0a",
        sidebar: "#0a0a0a",
        panel: "#0f0f10",
        softPanel: "rgba(255,255,255,0.022)",
        border: "rgba(255,255,255,0.055)",
        text: "#ffffff",
        textSoft: "rgba(255,255,255,0.8)",
        textMuted: "rgba(255,255,255,0.45)",
        textFaint: "rgba(255,255,255,0.28)",
        hover: "rgba(255,255,255,0.05)",
        selectedBg: "#ffffff",
        selectedText: "#000000",
        inputBg: "rgba(255,255,255,0.03)",
        cardBorder: "rgba(255,255,255,0.065)",
        purpleSoft: "rgba(167,139,250,0.1)",
        purpleBorder: "rgba(167,139,250,0.12)",
        purpleText: "#c4b5fd",
        greenLine: "#4ade80",
      };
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

function HomeIcon() {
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
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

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

function TaskIcon() {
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
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function GearIcon() {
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
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function DocIcon() {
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
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function UsersIcon() {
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function InboxIcon() {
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
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 17.76 4H6.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

function ChatIcon() {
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
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function SunMoonIcon({ theme }) {
  return theme === "dark" ? (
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
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ) : (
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
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function Avatar({ letter, img, color, size = 26 }) {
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
          border: "1.5px solid rgba(255,255,255,0.08)",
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
        border: "1.5px solid rgba(255,255,255,0.06)",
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

function DashboardHome({ activeTab, setActiveTab, colors }) {
  return (
    <>
      <div style={{ padding: "26px 28px 0", flexShrink: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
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
              Overview of tasks, team, and current activity.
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
            marginBottom: 16,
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
            gap: 14,
            marginBottom: 16,
          }}
        >
          {[
            { title: "Active Tasks", value: "24", extra: "+6 this week" },
            { title: "Open Projects", value: "08", extra: "2 launched" },
            { title: "Team Efficiency", value: "81%", extra: "Improving" },
            { title: "Revenue Trend", value: "$12.4k", extra: "This month" },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: colors.panel,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 14,
                padding: 14,
              }}
            >
              <div
                style={{
                  fontSize: 11.5,
                  color: colors.textMuted,
                  marginBottom: 8,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: colors.text,
                  marginBottom: 8,
                }}
              >
                {card.value}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "end",
                }}
              >
                <span style={{ fontSize: 11.5, color: colors.textFaint }}>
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
          gridTemplateColumns: "1fr 240px",
          gap: 16,
          padding: "0 28px 28px",
          minHeight: 0,
        }}
      >
        <div
          style={{
            background: colors.panel,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: 16,
            overflow: "hidden",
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
            Team Tasks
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
                  {task.time || task.due}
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

        <div style={{ display: "grid", gap: 16 }}>
          <div
            style={{
              background: colors.panel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 16,
              padding: 14,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: colors.text,
                marginBottom: 12,
              }}
            >
              Team
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {TEAM.map((member) => (
                <div key={member.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: colors.text,
                          fontWeight: 600,
                        }}
                      >
                        {member.name}
                      </div>
                      <div style={{ fontSize: 11, color: colors.textMuted }}>
                        {member.role}
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: colors.textMuted }}>
                      {member.pct}%
                    </div>
                  </div>
                  <div
                    style={{
                      height: 6,
                      borderRadius: 999,
                      background: colors.inputBg,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${member.pct}%`,
                        height: "100%",
                        background: member.color,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: colors.panel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 16,
              padding: 14,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: colors.text,
                marginBottom: 12,
              }}
            >
              Recent Activity
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {RECENT.map((item, i) => (
                <div
                  key={i}
                  style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
                >
                  <Avatar
                    letter={item.name[0]}
                    size={26}
                    color={item.color}
                    colors={colors}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 12.5,
                        color: colors.textSoft,
                        lineHeight: 1.45,
                      }}
                    >
                      {item.text}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: colors.textFaint,
                        marginTop: 3,
                      }}
                    >
                      {item.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: colors.panel,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 16,
              padding: 14,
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
              Growth
            </div>
            <MiniLine colors={colors} />
          </div>
        </div>
      </div>
    </>
  );
}

function DashboardInner() {
  const { user, loading, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("Overview");
  const [activePath, setActivePath] = useState("dashboard");
  const colors = getThemeColors(theme);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      window.location.replace("/");
    }
  }, [loading, isAuthenticated]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.bg,
          color: colors.textMuted,
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
        }}
      >
        Loading...
      </div>
    );
  }

  if (!user) return null;

  const userName =
    user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
  const userEmail = user.email || "";
  const userAvatar = user.user_metadata?.avatar_url;
  const userInitial = userName?.[0]?.toUpperCase() || "U";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: colors.bg,
        color: colors.textSoft,
        fontSize: 13,
        transition: "all 0.2s ease",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${theme === "light" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.08)"}; border-radius: 999px; }
      `}</style>

      <aside
        style={{
          width: 220,
          flexShrink: 0,
          background: colors.sidebar,
          borderRight: `1px solid ${colors.border}`,
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            padding: "18px 16px 14px",
            borderBottom: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontWeight: 800,
              fontSize: 20,
              color: colors.text,
              letterSpacing: "-0.02em",
            }}
          >
            <img
              src="/images/logo.png"
              alt="Ad-it Logo"
              style={{
                width: 40,
                height: 40,
                borderRadius: 9,
                objectFit: "contain",
                display: "block",
              }}
            />
            Ad it
          </div>
        </div>

        <div style={{ padding: "10px 8px 0" }}>
          <button
            onClick={toggleTheme}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 12px",
              borderRadius: 10,
              border: `1px solid ${colors.border}`,
              background: colors.panel,
              color: colors.text,
              cursor: "pointer",
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            <SunMoonIcon theme={theme} />
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <nav style={{ padding: "4px 8px", flex: 1 }}>
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.path;

            return (
              <button
                key={item.path}
                onClick={() => setActivePath(item.path)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "none",
                  background: isActive ? colors.selectedBg : "transparent",
                  color: isActive ? colors.selectedText : colors.textSoft,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: isActive ? 700 : 500,
                  transition: "all 0.15s",
                  marginBottom: 3,
                }}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div
            style={{
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: 1.2,
              color: colors.textFaint,
              textTransform: "uppercase",
              padding: "14px 9px 6px",
            }}
          >
            Other
          </div>

          {SIDEBAR_OTHER.map((link) => {
            const Icon = link.icon;
            const isActive = activePath === link.path;

            return (
              <button
                key={link.path}
                onClick={() => setActivePath(link.path)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "9px 10px",
                  borderRadius: 9,
                  border: "none",
                  background: isActive ? colors.selectedBg : "transparent",
                  color: isActive ? colors.selectedText : colors.textMuted,
                  cursor: "pointer",
                  fontSize: 13,
                  textAlign: "left",
                  transition: "all 0.12s",
                  marginBottom: 2,
                }}
              >
                <Icon />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ padding: "0 10px 12px" }}>
          <div
            style={{
              background: colors.purpleSoft,
              border: `1px solid ${colors.purpleBorder}`,
              borderRadius: 11,
              padding: "14px 13px",
            }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: colors.textSoft,
                marginBottom: 5,
              }}
            >
              ✨ Boost Your UGC ADs with Social Automation.
            </div>
            <div
              style={{
                fontSize: 11.5,
                color: colors.textMuted,
                lineHeight: 1.55,
                marginBottom: 11,
              }}
            >
              Get faster upload on every platform with automation.
            </div>
            <button
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: 7,
                border: "none",
                background: colors.selectedBg,
                color: colors.selectedText,
                fontWeight: 700,
                fontSize: 12.5,
                cursor: "pointer",
              }}
            >
              Upgrade to Max
            </button>
          </div>
        </div>

        <div
          style={{
            padding: "10px 12px",
            borderTop: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Avatar
            letter={userInitial}
            img={userAvatar}
            size={30}
            colors={colors}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 600,
                color: colors.text,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {userName}
            </div>
            <div
              style={{
                fontSize: 11,
                color: colors.textFaint,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {userEmail}
            </div>
          </div>
          <button
            onClick={handleSignOut}
            title="Sign out"
            style={{
              background: "none",
              border: "none",
              color: colors.textFaint,
              cursor: "pointer",
              fontSize: 13,
              padding: 3,
              borderRadius: 4,
              flexShrink: 0,
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </aside>

      <main
        style={{
          flex: 1,
          overflowY: "auto",
          background: colors.bg,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        {activePath === "dashboard" && (
          <DashboardHome
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            colors={colors}
          />
        )}
        {activePath === "image-space" && (
          <ImageSpace theme={theme} colors={colors} />
        )}
        {activePath === "video-space" && (
          <VideoSpace theme={theme} colors={colors} />
        )}
        {activePath === "marketing-blog" && (
          <MarketingBlog theme={theme} colors={colors} />
        )}
        {activePath === "social-connectors" && (
          <SocialConnectors theme={theme} colors={colors} />
        )}
        {activePath === "report-issue" && (
          <ReportIssue theme={theme} colors={colors} />
        )}
        {activePath === "settings" && (
          <Settings theme={theme} colors={colors} />
        )}
        {activePath === "ai-ad-templates" && (
          <AiAdTemplate theme={theme} colors={colors} />
        )}
      </main>
    </div>
  );
}

function MiniLine() {
  return (
    <svg width="64" height="28" viewBox="0 0 64 28" fill="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 24 L10 20 L22 16 L32 11 L44 7 L54 4 L64 2"
        stroke="#4ade80"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Dashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("Overview");
  const [activePath, setActivePath] = useState("tasks");

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      window.location.replace("/");
    }
  }, [loading, isAuthenticated]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "rgba(255,255,255,0.45)",
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
        }}
      >
        Loading...
      </div>
    );
  }

  if (!user) return null;

  const userName =
    user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
  const userEmail = user.email || "";
  const userAvatar = user.user_metadata?.avatar_url;
  const userInitial = userName?.[0]?.toUpperCase() || "U";

  return (
    <ThemeProvider>
      <div
        style={{
          display: "flex",
          height: "100vh",
          overflow: "hidden",
          fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          background: "#0a0a0a",
          color: "#e2e8f0",
          fontSize: 13,
        }}
      >
        <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 999px; }
        .sl:hover { background: rgba(255,255,255,0.05) !important; color: rgba(255,255,255,0.82) !important; }
        .tr:hover { background: rgba(255,255,255,0.025) !important; }
        .tab:hover { color: rgba(255,255,255,0.75) !important; }
        .ghost:hover { background: rgba(255,255,255,0.04) !important; }
      `}</style>

        <aside
          style={{
            width: 220,
            flexShrink: 0,
            background: "#0a0a0a",
            borderRight: "1px solid rgba(255,255,255,0.055)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              padding: "18px 16px 14px",
              borderBottom: "1px solid rgba(255,255,255,0.055)",
              display: "flex",
              alignItems: "center",
              gap: 9,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                fontWeight: 800,
                fontSize: 20,
                color: "#fff",
                letterSpacing: "-0.02em",
              }}
            >
              <img
                src="/images/logo.png"
                alt="Ad-it Logo"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 9,
                  objectFit: "contain",
                  display: "block",
                }}
              />
              Ad it
            </div>
          </div>

          <nav style={{ padding: "4px 8px", flex: 1 }}>
            {SIDEBAR_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = activePath === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => setActivePath(item.path)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "none",
                    background: isActive
                      ? "rgba(167,139,250,0.1)"
                      : "transparent",
                    color: isActive ? "#c4b5fd" : "rgba(255,255,255,0.55)",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: isActive ? 600 : 500,
                    transition: "all 0.15s",
                  }}
                >
                  <Icon />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: 1.2,
                color: "rgba(255,255,255,0.2)",
                textTransform: "uppercase",
                padding: "14px 9px 6px",
              }}
            >
              Other
            </div>

            {SIDEBAR_OTHER.map((link) => {
              const Icon = link.icon;
              const isActive = activePath === link.path;

              return (
                <button
                  key={link.path}
                  className="sl"
                  onClick={() => setActivePath(link.path)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 9px",
                    borderRadius: 7,
                    border: "none",
                    background: isActive
                      ? "rgba(255,255,255,0.04)"
                      : "transparent",
                    color: isActive
                      ? "rgba(255,255,255,0.8)"
                      : "rgba(255,255,255,0.35)",
                    cursor: "pointer",
                    fontSize: 13,
                    textAlign: "left",
                    transition: "all 0.12s",
                    marginBottom: 1,
                  }}
                >
                  <Icon />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          <div style={{ padding: "0 10px 12px" }}>
            <div
              style={{
                background: "rgba(167,139,250,0.06)",
                border: "1px solid rgba(167,139,250,0.12)",
                borderRadius: 11,
                padding: "14px 13px",
              }}
            >
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.7)",
                  marginBottom: 5,
                }}
              >
                ✨ Boost Your UGC ADs with Social Automation.
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  color: "rgba(255,255,255,0.3)",
                  lineHeight: 1.55,
                  marginBottom: 11,
                }}
              >
                Get faster upload on every platform with automation.
              </div>
              <button
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: 7,
                  border: "none",
                  background: "#696767",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 12.5,
                  cursor: "pointer",
                }}
              >
                Upgrade to Max
              </button>
            </div>
          </div>

          <div
            style={{
              padding: "10px 12px",
              borderTop: "1px solid rgba(255,255,255,0.055)",
              display: "flex",
              alignItems: "center",
              gap: 9,
            }}
          >
            <Avatar letter={userInitial} img={userAvatar} size={30} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "#e2e8f0",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {userName}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.28)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {userEmail}
              </div>
            </div>
            <button
              onClick={handleSignOut}
              title="Sign out"
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.22)",
                cursor: "pointer",
                fontSize: 13,
                padding: 3,
                borderRadius: 4,
                flexShrink: 0,
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </aside>

        <main
          style={{
            flex: 1,
            overflowY: "auto",
            background: "#0a0a0a",
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
          }}
        >
          {activePath === "dashboard" && <Home />}
          {activePath === "image-space" && <ImageSpace />}
          {activePath === "video-space" && <VideoSpace />}
          {activePath === "marketing-blog" && <MarketingBlog />}
          {activePath === "social-connectors" && <SocialConnectors />}
          {activePath === "report-issue" && <ReportIssue />}
          {activePath === "settings" && <Settings />}
          {activePath === "ai-ad-templates" && <AiAdTemplate />}
        </main>
      </div>
    </ThemeProvider>
  );
}
