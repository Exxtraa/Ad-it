import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../lib/supabase";
import { useTheme } from "../context/ThemeContext";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$5",
    period: "one time",
    description: "For individuals testing the waters.",
    features: [
      "3 UGC Videos",
      "Product URL Import",
      "AI Script Generation",
      "HD Export",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For scaling creators and small teams.",
    features: [
      "50 UGC Videos/Month",
      "AI Captions",
      "AI Hashtags",
      "Social Publishing",
      "Analytics Dashboard",
    ],
    popular: true,
  },
  {
    id: "max",
    name: "Max",
    price: "$99",
    period: "per month",
    description: "For agencies and unlimited growth.",
    features: [
      "Unlimited UGC Videos",
      "Unlimited AI Images",
      "Auto Publishing",
      "Post Scheduling",
      "Automation Workflows",
      "Priority Support",
      "API Access",
    ],
  },
];

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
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
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function LogOutIcon() {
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
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Settings() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [showPlans, setShowPlans] = useState(false);
  const [subscription, setSubscription] = useState(null);
  const [loadingSub, setLoadingSub] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      if (!user?.id) return;
      setLoadingSub(true);
      try {
        const { data, error } = await supabase
          .from("subscriptions")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .single();

        if (!error && data) {
          setSubscription(data);
        }
      } catch (e) {
        console.error("Subscription fetch error", e);
      } finally {
        setLoadingSub(false);
      }
    };
    fetchSubscription();
  }, [user]);

  const userName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "User";
  const userEmail = user?.email || "";
  const userAvatar =
    user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null;
  const userInitial = userName?.[0]?.toUpperCase() || "U";

  const currentPlanId =
    subscription?.plan_id ||
    subscription?.plan ||
    subscription?.product_name?.toLowerCase() ||
    "pro";

  const currentPlanData =
    PLANS.find((p) => p.id === currentPlanId.toLowerCase()) || PLANS[1];

  const renewalDate = subscription?.current_period_end
    ? new Date(subscription.current_period_end).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : subscription?.renews_at
      ? new Date(subscription.renews_at).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "28 Jul 2026";

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  const isDark = theme === "dark";

  const C = {
    bg: isDark ? "#0a0a0a" : "#f5f4f0",
    surface: isDark ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.028)",
    border: isDark ? "rgba(255,255,255,0.065)" : "rgba(0,0,0,0.09)",
    borderSub: isDark ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.06)",
    text: isDark ? "#ffffff" : "#111111",
    textMuted: isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.5)",
    textFaint: isDark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.3)",
    inputBg: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
    sectionLabel: isDark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.3)",
    btnBg: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)",
    btnBorder: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)",
    btnText: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.55)",
    toggleBg: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
    toggleBorder: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: C.bg,
        color: C.text,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        transition: "background 0.22s ease, color 0.22s ease",
      }}
    >
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
          transition: background 0.15s ease, background-color 0.15s ease,
                      border-color 0.15s ease, color 0.15s ease,
                      box-shadow 0.15s ease !important;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.18); border-radius: 999px; }

        .s-action-btn:hover {
          background: rgba(167,139,250,0.08) !important;
          color: #a78bfa !important;
          border-color: rgba(167,139,250,0.2) !important;
        }

        .s-signout-btn:hover {
          background: rgba(239,68,68,0.1) !important;
          border-color: rgba(239,68,68,0.22) !important;
          color: #fca5a5 !important;
        }

        .s-plan-card:hover {
          border-color: rgba(167,139,250,0.28) !important;
        }

        .s-toggle-pill:hover {
          opacity: 0.85;
        }

        .s-upgrade-btn:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }

        .s-settings-shell {
          flex: 1;
          overflow-y: auto;
          padding: 18px 22px 36px;
        }

        .s-plan-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 11px;
        }

        @media (max-width: 1100px) {
          .s-plan-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 760px) {
          .s-header {
            padding: 12px 16px !important;
          }

          .s-settings-shell {
            padding: 16px 16px 28px !important;
          }

          .s-account-top {
            flex-wrap: wrap;
            align-items: flex-start !important;
          }

          .s-account-row {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .s-subscription-top {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .s-subscription-actions {
            width: 100%;
            flex-wrap: wrap;
          }

          .s-subscription-actions > button {
            flex: 1 1 180px;
          }

          .s-annual-box {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .s-signout-row {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .s-plan-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 560px) {
          .s-title {
            font-size: 17px !important;
          }

          .s-account-top,
          .s-account-row,
          .s-signout-row {
            padding-left: 14px !important;
            padding-right: 14px !important;
          }

          .s-plan-card {
            padding: 15px 13px !important;
          }

          .s-subscription-card {
            padding: 15px 14px !important;
          }

          .s-signout-btn,
          .s-full-btn {
            width: 100%;
            justify-content: center;
          }

          .s-toggle-pill {
            transform: scale(0.98);
          }
        }
      `}</style>

      <header
        className="s-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "13px 22px",
          borderBottom: `1px solid ${C.border}`,
          flexShrink: 0,
          background: C.bg,
          transition: "background 0.22s ease, border-color 0.22s ease",
        }}
      >
        <h1
          className="s-title"
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: C.text,
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          Settings
        </h1>

        <div
          className="s-toggle-pill"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0,
            background: C.toggleBg,
            border: `1px solid ${C.toggleBorder}`,
            borderRadius: 999,
            padding: "3px",
            cursor: "pointer",
            transition: "all 0.18s ease",
            flexShrink: 0,
          }}
          title={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          <div
            style={{
              width: 32,
              height: 28,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: !isDark ? "rgba(255,180,0,0.15)" : "transparent",
              color: !isDark ? "#f59e0b" : C.textFaint,
              transition: "all 0.18s ease",
            }}
          >
            <SunIcon />
          </div>

          <div
            style={{
              width: 32,
              height: 28,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: isDark ? "rgba(167,139,250,0.12)" : "transparent",
              color: isDark ? "#a78bfa" : C.textFaint,
              transition: "all 0.18s ease",
            }}
          >
            <MoonIcon />
          </div>
        </div>
      </header>

      <div className="s-settings-shell">
        <div style={{ maxWidth: 720 }}>
          <section style={{ marginBottom: 26 }}>
            <p
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: C.sectionLabel,
                letterSpacing: 1.3,
                textTransform: "uppercase",
                marginBottom: 11,
              }}
            >
              Account
            </p>

            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                overflow: "hidden",
                transition: "all 0.22s ease",
              }}
            >
              <div
                className="s-account-top"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "17px 20px",
                  borderBottom: `1px solid ${C.borderSub}`,
                }}
              >
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt={userName}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: `2px solid ${C.border}`,
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 19,
                      fontWeight: 800,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {userInitial}
                  </div>
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 14.5,
                      fontWeight: 700,
                      color: C.text,
                      wordBreak: "break-word",
                    }}
                  >
                    {userName}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: C.textMuted,
                      marginTop: 2,
                      wordBreak: "break-word",
                    }}
                  >
                    {userEmail}
                  </div>
                </div>

                <button
                  className="s-action-btn s-full-btn"
                  style={{
                    padding: "8px 13px",
                    borderRadius: 10,
                    border: `1px solid ${C.btnBorder}`,
                    background: C.btnBg,
                    color: C.btnText,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    flexShrink: 0,
                  }}
                >
                  Change avatar
                </button>

                <button
                onClick={async () => {
                  const { data } = await supabase.auth.getSession();
                  console.log("TOKEN:", data.session?.access_token);
                  await navigator.clipboard.writeText(
                    data.session?.access_token || "",
                  );
                  alert("Token copied");
                }}
              >
                Copy Token
              </button>
              </div>

              

              {[
                {
                  label: "Full Name",
                  value: userName,
                  action: "Change full name",
                },
                {
                  label: "Username",
                  value:
                    user?.user_metadata?.user_name ||
                    user?.email?.split("@")[0] ||
                    "user",
                  action: "Change username",
                },
                { label: "Email", value: userEmail, action: null },
              ].map((row, i) => (
                <div
                  key={i}
                  className="s-account-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "13px 20px",
                    borderBottom: i < 2 ? `1px solid ${C.borderSub}` : "none",
                    gap: 12,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 11,
                        color: C.textFaint,
                        marginBottom: 3,
                        fontWeight: 500,
                      }}
                    >
                      {row.label}
                    </div>
                    <div
                      style={{
                        fontSize: 13.5,
                        color: C.text,
                        fontWeight: 500,
                        wordBreak: "break-word",
                      }}
                    >
                      {row.value}
                    </div>
                  </div>

                  {row.action && (
                    <button
                      className="s-action-btn s-full-btn"
                      style={{
                        padding: "8px 13px",
                        borderRadius: 10,
                        border: `1px solid ${C.btnBorder}`,
                        background: C.btnBg,
                        color: C.btnText,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        flexShrink: 0,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.action}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 26 }}>
            <p
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: C.sectionLabel,
                letterSpacing: 1.3,
                textTransform: "uppercase",
                marginBottom: 11,
              }}
            >
              Your Subscription
            </p>

            {loadingSub ? (
              <div
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: "22px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 120,
                    height: 14,
                    borderRadius: 8,
                    background: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.07)",
                  }}
                />
              </div>
            ) : (
              <>
                <div
                  className="s-subscription-card"
                  style={{
                    background: isDark
                      ? "linear-gradient(135deg, rgba(167,139,250,0.09), rgba(255,255,255,0.02))"
                      : "linear-gradient(135deg, rgba(167,139,250,0.07), rgba(0,0,0,0.02))",
                    border: "1px solid rgba(167,139,250,0.2)",
                    borderRadius: 16,
                    padding: "18px 20px",
                    marginBottom: 12,
                    transition: "all 0.22s ease",
                  }}
                >
                  <div
                    className="s-subscription-top"
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 11.5,
                          color: C.textMuted,
                          marginBottom: 5,
                        }}
                      >
                        Thanks for subscribing to Ad it
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 9,
                          marginBottom: 4,
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 17,
                            fontWeight: 800,
                            color: C.text,
                          }}
                        >
                          {currentPlanData.name} Plan
                        </span>

                        <span
                          style={{
                            padding: "3px 9px",
                            borderRadius: 999,
                            background: "rgba(167,139,250,0.14)",
                            border: "1px solid rgba(167,139,250,0.25)",
                            color: "#c4b5fd",
                            fontSize: 10.5,
                            fontWeight: 700,
                          }}
                        >
                          {subscription?.status === "active" || !subscription
                            ? "ACTIVE"
                            : (subscription?.status || "ACTIVE").toUpperCase()}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: 12,
                          color: C.textMuted,
                          wordBreak: "break-word",
                        }}
                      >
                        Renews on {renewalDate} · {currentPlanData.price}/
                        {currentPlanData.period === "one time"
                          ? "one time"
                          : "mo"}
                      </div>
                    </div>

                    <div
                      className="s-subscription-actions"
                      style={{ display: "flex", gap: 8 }}
                    >
                      <button
                        className="s-action-btn"
                        style={{
                          padding: "8px 14px",
                          borderRadius: 10,
                          border: `1px solid ${C.btnBorder}`,
                          background: C.btnBg,
                          color: C.btnText,
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        Manage
                      </button>

                      <button
                        className="s-upgrade-btn"
                        onClick={() => setShowPlans((v) => !v)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: 10,
                          border: "1px solid rgba(167,139,250,0.3)",
                          background: "rgba(167,139,250,0.1)",
                          color: "#c4b5fd",
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {showPlans ? "Hide plans" : "Upgrade plan"}
                      </button>
                    </div>
                  </div>

                  <div
                    className="s-annual-box"
                    style={{
                      marginTop: 13,
                      padding: "9px 13px",
                      borderRadius: 10,
                      background: C.inputBg,
                      border: `1px solid ${C.btnBorder}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ fontSize: 12.5, color: C.textMuted }}>
                      💡 Save 17% by switching to an annual plan
                    </div>

                    <button
                      className="s-full-btn"
                      style={{
                        padding: "6px 13px",
                        borderRadius: 8,
                        border: `1px solid ${C.btnBorder}`,
                        background: C.btnBg,
                        color: C.btnText,
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Switch
                    </button>
                  </div>
                </div>

                {showPlans && (
                  <div className="s-plan-grid">
                    {PLANS.map((plan) => {
                      const isCurrent = plan.id === currentPlanData.id;
                      return (
                        <div
                          key={plan.id}
                          className="s-plan-card"
                          style={{
                            background: isCurrent
                              ? "rgba(167,139,250,0.07)"
                              : C.surface,
                            border: isCurrent
                              ? "1.5px solid rgba(167,139,250,0.3)"
                              : `1px solid ${C.border}`,
                            borderRadius: 16,
                            padding: "17px 15px",
                            transition: "all 0.16s",
                            position: "relative",
                            minWidth: 0,
                          }}
                        >
                          {(isCurrent || plan.popular) && (
                            <span
                              style={{
                                position: "absolute",
                                top: 11,
                                right: 11,
                                padding: "2px 8px",
                                borderRadius: 999,
                                background: "rgba(167,139,250,0.14)",
                                color: "#c4b5fd",
                                fontSize: 9.5,
                                fontWeight: 700,
                              }}
                            >
                              {isCurrent ? "CURRENT" : "POPULAR"}
                            </span>
                          )}

                          <div
                            style={{
                              fontSize: 14.5,
                              fontWeight: 800,
                              color: C.text,
                              marginBottom: 3,
                              paddingRight: 60,
                            }}
                          >
                            {plan.name}
                          </div>

                          <div
                            style={{
                              fontSize: 22,
                              fontWeight: 900,
                              color: C.text,
                              letterSpacing: "-0.03em",
                              marginBottom: 2,
                              lineHeight: 1.1,
                            }}
                          >
                            {plan.price}
                            <span
                              style={{
                                fontSize: 11.5,
                                fontWeight: 400,
                                color: C.textMuted,
                                marginLeft: 3,
                              }}
                            >
                              {plan.period}
                            </span>
                          </div>

                          <div
                            style={{
                              fontSize: 11.5,
                              color: C.textMuted,
                              marginBottom: 12,
                            }}
                          >
                            {plan.description}
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 7,
                              marginBottom: 14,
                            }}
                          >
                            {plan.features.map((f, i) => (
                              <div
                                key={i}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 7,
                                  fontSize: 11.5,
                                  color: C.textMuted,
                                }}
                              >
                                <span
                                  style={{ color: "#a78bfa", flexShrink: 0 }}
                                >
                                  <CheckIcon />
                                </span>
                                <span style={{ minWidth: 0 }}>{f}</span>
                              </div>
                            ))}
                          </div>

                          <button
                            className="s-full-btn"
                            style={{
                              width: "100%",
                              padding: "9px",
                              borderRadius: 10,
                              border: isCurrent
                                ? "1px solid rgba(167,139,250,0.25)"
                                : "none",
                              background: isCurrent
                                ? "transparent"
                                : "linear-gradient(135deg,#a78bfa,#7c3aed)",
                              color: isCurrent ? "#c4b5fd" : "#fff",
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: isCurrent ? "default" : "pointer",
                              opacity: isCurrent ? 0.65 : 1,
                            }}
                          >
                            {isCurrent
                              ? "Current plan"
                              : `Upgrade to ${plan.name}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </section>

          <section>
            <p
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                color: C.sectionLabel,
                letterSpacing: 1.3,
                textTransform: "uppercase",
                marginBottom: 11,
              }}
            >
              Account Actions
            </p>

            <div
              className="s-signout-row"
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: "15px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
                transition: "all 0.22s ease",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: C.text,
                    marginBottom: 3,
                  }}
                >
                  Sign out
                </div>
                <div style={{ fontSize: 12, color: C.textMuted }}>
                  You will be returned to the landing page.
                </div>
              </div>

              <button
                className="s-signout-btn s-full-btn"
                onClick={handleSignOut}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "9px 15px",
                  borderRadius: 10,
                  border: "1px solid rgba(239,68,68,0.15)",
                  background: "rgba(239,68,68,0.06)",
                  color: "#fca5a5",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <LogOutIcon />
                Sign out
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
