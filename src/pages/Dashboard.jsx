import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../lib/supabase";

const SIDEBAR_LINKS = [
  { icon: HomeIcon, label: "Dashboard", path: "dashboard" },
  { icon: InboxIcon, label: "Image Studio", path: "image studio", badge: 10 },
  { icon: TaskIcon, label: "Video Studio", path: "video studio" },
  { icon: UsersIcon, label: "Social Connecters", path: "social connectors" },
];

const SIDEBAR_OTHER = [
  { icon: DocIcon, label: "Ai Ad Templates", path: "ai ad templates" },
  { icon: InboxIcon, label: "Marketing Blogs", path: "marketing blogs" },
  { icon: ChatIcon, label: "Report Issue", path: "report issue" },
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
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function TaskIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function InboxIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 17.76 4H6.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function Avatar({ letter, img, color, size = 26 }) {
  const palette = ["#a78bfa", "#67e8f9", "#f9a8d4", "#fb923c", "#4ade80", "#60a5fa"];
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
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2.5, height: 28 }}>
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

  const userName = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
  const userEmail = user.email || "";
  const userAvatar = user.user_metadata?.avatar_url;
  const userInitial = userName?.[0]?.toUpperCase() || "U";

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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
          {SIDEBAR_LINKS.map((link) => {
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
                  background: isActive ? "rgba(167,139,250,0.1)" : "transparent",
                  color: isActive ? "#c4b5fd" : "rgba(255,255,255,0.42)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: isActive ? 500 : 400,
                  textAlign: "left",
                  transition: "all 0.12s",
                  marginBottom: 1,
                }}
              >
                <Icon />
                <span>{link.label}</span>
                {link.badge ? (
                  <span
                    style={{
                      marginLeft: "auto",
                      background: "rgba(167,139,250,0.15)",
                      color: "#c4b5fd",
                      borderRadius: 8,
                      padding: "1px 6px",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {link.badge}
                  </span>
                ) : null}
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
                  background: isActive ? "rgba(255,255,255,0.04)" : "transparent",
                  color: isActive ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.35)",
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
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,0.7)", marginBottom: 5 }}>
              ✨ Boost Your UGC with Social Automation
            </div>
            <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.3)", lineHeight: 1.55, marginBottom: 11 }}>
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
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        }}
      >
        <div style={{ padding: "26px 28px 0", flexShrink: 0 }}>
          <h1
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            Dashboard
          </h1>

          <div
            style={{
              display: "flex",
              gap: 2,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              marginBottom: 22,
            }}
          >
            {TABS.map((tab) => (
              <button
                key={tab}
                className="tab"
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "7px 14px",
                  border: "none",
                  background: "transparent",
                  color: activeTab === tab ? "#fff" : "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: activeTab === tab ? 600 : 400,
                  borderBottom: activeTab === tab ? "1.5px solid #a78bfa" : "1.5px solid transparent",
                  transition: "all 0.12s",
                  marginBottom: -1,
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)", marginBottom: 10, fontWeight: 500 }}>
                Tasks completed
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>
                    158
                  </div>
                  <div style={{ fontSize: 11.5, color: "#4ade80", fontWeight: 600, marginTop: 5 }}>+3.2%</div>
                </div>
                <MiniBar />
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)", marginBottom: 10, fontWeight: 500 }}>
                Completion rate
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>
                    89%
                  </div>
                  <div style={{ fontSize: 11.5, color: "#4ade80", fontWeight: 600, marginTop: 5 }}>+6.5%</div>
                </div>
                <MiniLine />
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.35)", marginBottom: 10, fontWeight: 500 }}>
                Pending reviews
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", lineHeight: 1, letterSpacing: "-0.02em" }}>
                    7
                  </div>
                  <div style={{ display: "flex", marginTop: 7 }}>
                    {["O", "D", "S"].map((a, j) => (
                      <div key={j} style={{ marginLeft: j === 0 ? 0 : -5 }}>
                        <Avatar letter={a} size={20} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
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
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h2 style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>My day</h2>
              <button
                className="ghost"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#a78bfa",
                  cursor: "pointer",
                  fontSize: 12.5,
                  fontWeight: 500,
                  padding: "6px 10px",
                  borderRadius: 8,
                }}
              >
                View all
              </button>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              {TASKS.map((task, i) => (
                <div
                  key={task.id}
                  className="tr"
                  style={{
                    padding: "14px 16px",
                    borderBottom: i < TASKS.length - 1 ? "1px solid rgba(255,255,255,0.045)" : "none",
                    cursor: "pointer",
                    transition: "background 0.12s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 11 }}>
                    <div
                      style={{
                        width: 15,
                        height: 15,
                        borderRadius: 4,
                        border: "1.5px solid rgba(255,255,255,0.15)",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    />

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 500,
                          color: "rgba(255,255,255,0.85)",
                          marginBottom: 7,
                          lineHeight: 1.4,
                        }}
                      >
                        {task.title}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 7 }}>
                        <span
                          style={{
                            padding: "2px 7px",
                            borderRadius: 5,
                            fontSize: 11,
                            fontWeight: 600,
                            background: priorityStyle[task.priority].bg,
                            color: priorityStyle[task.priority].color,
                          }}
                        >
                          {task.priority}
                        </span>

                        <span
                          style={{
                            padding: "2px 7px",
                            borderRadius: 5,
                            fontSize: 11,
                            fontWeight: 500,
                            background: statusStyle[task.status].bg,
                            color: statusStyle[task.status].color,
                          }}
                        >
                          ● {task.status}
                        </span>

                        <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.3)" }}>{task.client}</span>

                        {task.time ? (
                          <span
                            style={{
                              marginLeft: "auto",
                              fontSize: 11,
                              color: "rgba(255,255,255,0.25)",
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <polyline points="12 6 12 12 16 14" />
                            </svg>
                            {task.time}
                          </span>
                        ) : null}

                        {task.due ? (
                          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.22)" }}>{task.due}</span>
                        ) : null}

                        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", display: "flex", gap: 8, alignItems: "center" }}>
                          {task.comments > 0 ? (
                            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                              </svg>
                              {task.comments}
                            </span>
                          ) : null}

                          {task.attachments > 0 ? (
                            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                              </svg>
                              {task.attachments}
                            </span>
                          ) : null}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexShrink: 0 }}>
                      {task.avatars.map((a, j) => (
                        <div key={j} style={{ marginLeft: j === 0 ? 0 : -5 }}>
                          <Avatar letter={a} size={22} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                padding: "16px",
              }}
            >
              <h3 style={{ fontSize: 12.5, fontWeight: 700, color: "rgba(255,255,255,0.75)", marginBottom: 14 }}>
                Team capacity
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {TEAM.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <Avatar letter={m.name[0]} color={m.color} size={28} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 500,
                          color: "rgba(255,255,255,0.7)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          marginBottom: 5,
                        }}
                      >
                        {m.name}
                      </div>
                      <div
                        style={{
                          height: 3,
                          borderRadius: 3,
                          background: "rgba(255,255,255,0.06)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${m.pct}%`,
                            background: m.color,
                            borderRadius: 3,
                            opacity: 0.8,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.065)",
                borderRadius: 12,
                padding: "16px",
              }}
            >
              <h3 style={{ fontSize: 12.5, fontWeight: 700, color: "rgba(255,255,255,0.75)", marginBottom: 14 }}>
                Recent mentions
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {RECENT.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 9 }}>
                    <Avatar letter={r.name[0]} color={r.color} size={28} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{r.name}</span>
                        <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.2)" }}>{r.time}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.3)", lineHeight: 1.45 }}>
                        {r.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: 9,
                border: "1px dashed rgba(255,255,255,0.1)",
                background: "transparent",
                color: "rgba(255,255,255,0.3)",
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: 500,
                transition: "all 0.12s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(167,139,250,0.3)";
                e.currentTarget.style.color = "#c4b5fd";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.color = "rgba(255,255,255,0.3)";
              }}
            >
              + New Task
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}