import { useState } from "react";

const PLATFORMS = [
  {
    id: "instagram",
    name: "Instagram",
    desc: "Share reels, posts and stories directly.",
    glowColor: "rgba(225,48,108,0.5)",
    gradient: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    desc: "Publish ads and posts to Pages and Groups.",
    glowColor: "rgba(24,119,242,0.5)",
    gradient: "linear-gradient(135deg,#1877f2,#0d6efd)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    id: "x",
    name: "X (Twitter)",
    desc: "Post threads, videos and promotional content.",
    glowColor: "rgba(255,255,255,0.3)",
    gradient: "linear-gradient(135deg,#111,#333)",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.73-8.835L1.254 2.25H8.08l4.258 5.629 5.907-5.629zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    desc: "Publish B2B content and thought leadership.",
    glowColor: "rgba(10,102,194,0.5)",
    gradient: "linear-gradient(135deg,#0a66c2,#004182)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
  id: "reddit",
  name: "Reddit",
  desc: "Share in communities and subreddits.",
  glowColor: "rgba(255,69,0,0.5)",
  gradient: "linear-gradient(135deg,#ff4500,#cc3700)",
  icon: (
    <img
      src={`${import.meta.env.BASE_URL}images/Reddit.png`}
      alt="Reddit"
      style={{
        width: 28,
        height: 28,
        objectFit: "contain",
        display: "block",
      }}
    />
  ),
},
  {
    id: "tiktok",
    name: "TikTok",
    desc: "Publish short videos and UGC ads natively.",
    glowColor: "rgba(0,242,234,0.4)",
    gradient: "linear-gradient(135deg,#010101,#333)",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.39a8.16 8.16 0 004.77 1.52V7.46a4.85 4.85 0 01-1-.77z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    desc: "Upload video ads and shorts to your channel.",
    glowColor: "rgba(255,0,0,0.5)",
    gradient: "linear-gradient(135deg,#ff0000,#cc0000)",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
  {
  id: "pinterest",
  name: "Pinterest",
  desc: "Post pins and visual product content.",
  glowColor: "rgba(230,0,35,0.45)",
  gradient: "linear-gradient(135deg,#e60023,#ad081b)",
  icon: (
    <img
      src={`${import.meta.env.BASE_URL}images/pinterest.png`}
      alt="Pinterest"
      style={{
        width: 28,
        height: 28,
        objectFit: "contain",
        display: "block",
      }}
    />
  ),
},
];

export default function SocialConnectors({ theme, colors }) {
  const [connected, setConnected] = useState({});
  const [hovered, setHovered] = useState(null);

  const handleConnect = (id) => {
    setConnected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: colors.bg,
        color: colors.text,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        transition: "background 0.2s ease, color 0.2s ease",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 999px; }
        .connect-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .disconnect-btn:hover { background: rgba(239,68,68,0.1) !important; border-color: rgba(239,68,68,0.22) !important; color: #fca5a5 !important; }
        button:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        @media (max-width: 1280px) {
          .social-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 980px) {
          .social-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 620px) {
          .social-grid {
            grid-template-columns: 1fr;
          }

          .social-header {
            padding: 14px 16px !important;
          }

          .social-body {
            padding: 16px !important;
          }

          .social-title {
            font-size: 17px !important;
          }

          .social-card {
            padding: 16px 14px 14px !important;
          }

          .social-top-row {
            flex-wrap: wrap;
            gap: 10px !important;
          }

          .social-connect-btn {
            width: 100%;
          }
        }
      `}</style>

      <header
        className="social-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
          borderBottom: `1px solid ${colors.border}`,
          flexShrink: 0,
          background: colors.bg,
          gap: 12,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h1
            className="social-title"
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: colors.text,
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            Social Connectors
          </h1>
        </div>
      </header>

      <div className="social-body" style={{ flex: 1, overflowY: "auto", padding: "18px 24px 24px" }}>
        <p
          style={{
            fontSize: 13,
            color: colors.textMuted,
            marginBottom: 20,
            maxWidth: 640,
            lineHeight: 1.65,
          }}
        >
          Connect your social accounts to publish UGC ads, reels and posts directly from Ad it without downloading and re-uploading.
        </p>

        <div className="social-grid">
          {PLATFORMS.map((platform) => {
            const isConnected = connected[platform.id];
            const isHovered = hovered === platform.id;

            return (
              <div
                key={platform.id}
                onMouseEnter={() => setHovered(platform.id)}
                onMouseLeave={() => setHovered(null)}
                className="social-card"
                style={{
                  background: colors.softPanel,
                  border: isHovered
                    ? `1.5px solid ${platform.glowColor}`
                    : isConnected
                    ? "1.5px solid rgba(134,239,172,0.25)"
                    : `1px solid ${colors.cardBorder}`,
                  borderRadius: 18,
                  padding: "20px 18px 16px",
                  transition: "all 0.2s ease",
                  boxShadow: isHovered
                    ? `0 0 24px ${platform.glowColor}, 0 4px 20px rgba(0,0,0,0.18)`
                    : isConnected
                    ? "0 0 12px rgba(134,239,172,0.1)"
                    : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 12,
                  minWidth: 0,
                }}
              >
                <div
                  className="social-top-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: platform.gradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      flexShrink: 0,
                      boxShadow: isHovered ? `0 4px 16px ${platform.glowColor}` : "none",
                      transition: "box-shadow 0.2s ease",
                    }}
                  >
                    {platform.icon}
                  </div>

                  {isConnected && (
                    <span
                      style={{
                        padding: "3px 9px",
                        borderRadius: 999,
                        background: "rgba(134,239,172,0.1)",
                        border: "1px solid rgba(134,239,172,0.2)",
                        color: "#86efac",
                        fontSize: 10.5,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      ● Connected
                    </span>
                  )}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: colors.text,
                      marginBottom: 5,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {platform.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: colors.textMuted,
                      lineHeight: 1.6,
                    }}
                  >
                    {platform.desc}
                  </div>
                </div>

                <button
                  className={`${isConnected ? "disconnect-btn" : "connect-btn"} social-connect-btn`}
                  onClick={() => handleConnect(platform.id)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: 12,
                    border: isConnected ? `1px solid ${colors.border}` : "none",
                    background: isConnected ? colors.inputBg : platform.gradient,
                    color: isConnected ? colors.textSoft : "#fff",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.16s ease",
                    boxShadow: !isConnected && isHovered ? `0 4px 16px ${platform.glowColor}` : "none",
                    marginTop: "auto",
                  }}
                >
                  {isConnected ? "Disconnect" : `Connect ${platform.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}