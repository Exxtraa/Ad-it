import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../lib/supabase";
import Home from "./Home";
import ImageSpace from "./ImageSpace";
import VideoSpace from "./VideoSpace";
import MarketingBlog from "./MarketingBlog";
import ReportIssue from "./ReportIssue";
import AiAdTemplate from "./AiAdTemplate";
import Settings from "./Settings";
import Task from "./Task";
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

function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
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

function DashboardInner() {
  const { user, loading, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("Overview");
  const [activePath, setActivePath] = useState("dashboard");
  const { theme, toggleTheme, colors } = useTheme();
  const [showTaskPage, setShowTaskPage] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      window.location.replace("/");
    }
  }, [loading, isAuthenticated]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const updateMobile = () => setIsMobile(media.matches);
    updateMobile();

    if (media.addEventListener) {
      media.addEventListener("change", updateMobile);
    } else {
      media.addListener(updateMobile);
    }

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener("change", updateMobile);
      } else {
        media.removeListener(updateMobile);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setIsMobileNavOpen(false);
    }
  }, [isMobile]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  const handleNavClick = (path) => {
    setActivePath(path);
    setShowTaskPage(false);
    if (isMobile) {
      setIsMobileNavOpen(false);
    }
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
        position: "relative",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; max-width: 100%; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${colors.scrollbar}; border-radius: 999px; }

        @media (max-width: 900px) {
          .dashboard-sidebar {
            position: fixed !important;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 50;
            width: min(86vw, 320px) !important;
            transform: translateX(-100%);
            transition: transform 0.22s ease;
            box-shadow: 0 18px 40px rgba(0,0,0,0.28);
          }

          .dashboard-sidebar.open {
            transform: translateX(0);
          }

          .dashboard-main {
            width: 100%;
            min-width: 0;
          }

          .dashboard-mobile-header {
            display: flex !important;
          }
        }

        @media (min-width: 901px) {
          .dashboard-mobile-header,
          .dashboard-sidebar-overlay {
            display: none !important;
          }
        }
      `}</style>

      {isMobile && isMobileNavOpen && (
        <div
          className="dashboard-sidebar-overlay"
          onClick={() => setIsMobileNavOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            zIndex: 40,
          }}
        />
      )}

      <aside
        className={`dashboard-sidebar ${isMobileNavOpen ? "open" : ""}`}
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
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontWeight: 800,
              fontSize: 20,
              color: colors.text,
              letterSpacing: "-0.02em",
              minWidth: 0,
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
                flexShrink: 0,
              }}
            />
            <span style={{ whiteSpace: "nowrap" }}>Ad it</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={toggleTheme}
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              style={{
                width: 38,
                height: 38,
                minWidth: 38,
                borderRadius: 12,
                border: `1px solid ${colors.border}`,
                background: colors.panel,
                color: colors.text,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.18s ease",
                flexShrink: 0,
              }}
            >
              <SunMoonIcon theme={theme} />
            </button>

            {isMobile && (
              <button
                onClick={() => setIsMobileNavOpen(false)}
                aria-label="Close menu"
                style={{
                  width: 38,
                  height: 38,
                  minWidth: 38,
                  borderRadius: 12,
                  border: `1px solid ${colors.border}`,
                  background: colors.panel,
                  color: colors.text,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>

        <nav style={{ padding: "4px 8px", flex: 1 }}>
          {SIDEBAR_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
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
                  marginBottom: 1,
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
              padding: "1px 9px 1px",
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
                onClick={() => handleNavClick(link.path)}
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
        className="dashboard-main"
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          background: colors.bg,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <div
          className="dashboard-mobile-header"
          style={{
            display: "none",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "12px 14px",
            borderBottom: `1px solid ${colors.border}`,
            background: colors.bg,
            position: "sticky",
            top: 0,
            zIndex: 20,
          }}
        >
          <button
            onClick={() => setIsMobileNavOpen(true)}
            aria-label="Open menu"
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: `1px solid ${colors.border}`,
              background: colors.panel,
              color: colors.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <MenuIcon />
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              minWidth: 0,
              flex: 1,
              justifyContent: "center",
            }}
          >
            <img
              src="/images/logo.png"
              alt="Ad-it Logo"
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                objectFit: "contain",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: colors.text,
                whiteSpace: "nowrap",
              }}
            >
              Ad it
            </span>
          </div>

          <button
            onClick={toggleTheme}
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: `1px solid ${colors.border}`,
              background: colors.panel,
              color: colors.text,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <SunMoonIcon theme={theme} />
          </button>
        </div>

        {activePath === "dashboard" && !showTaskPage && (
          <Home
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            colors={colors}
            onBrowseTasks={() => setShowTaskPage(true)}
          />
        )}

        {activePath === "dashboard" && showTaskPage && (
          <Task colors={colors} onBack={() => setShowTaskPage(false)} />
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

export default function Dashboard() {
  return (
    <ThemeProvider>
      <DashboardInner />
    </ThemeProvider>
  );
}