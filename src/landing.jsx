import React, { useState, useEffect, useRef } from "react";
import { supabase } from "./lib/supabase";
import { useAuth } from "./hooks/useAuth";

const FAN_CARDS = [
  {
    img: "/images/demo1.png",
    bg: "#1a1a2e",
  },
  {
    img: "/images/demo2.png",
    bg: "#16213e",
  },
  {
    img: "/images/demo3.png",
    bg: "#000000",
  },
  {
    img: "/images/demo4.png",
    bg: "#1b1b2f",
  },
  {
    img: "/images/demo5.png",
    bg: "#162447",
  },
  {
    img: "/images/demo6.png",
    bg: "#1f4068",
  },
  {
    img: "/images/demo8.png",
    bg: "#1b262c",
  },
];

const PLATFORMS = [
  {
    name: "Shopify",
    logo: "https://cdn.simpleicons.org/shopify/ffffff",
  },
  {
    name: "Instagram",
    logo: "/images/instagram.png",
  },
  {
    name: "Flipkart",
    logo: "/images/flipkart.png",
  },
  {
    name: "Walmart",
    logo: "/images/walmart.png",
  },
  {
    name: "X",
    logo: "/images/x.png",
  },
  {
    name: "Temu",
    logo: "/images/temu.png",
  },
  {
    name: "SHEIN",
    logo: "/images/shein.png",
  },
  {
    name: "Myntra",
    logo: "/images/myntra.png",
  },
];

const CARD_W = 260;
const CARD_H = 380;
const OVERLAP = 60;
const TOTAL = FAN_CARDS.length;
const CENTER = Math.floor(TOTAL / 2);
const SPREAD = CARD_W - OVERLAP;

function getBaseX(i) {
  return (i - CENTER) * SPREAD;
}

export default function Landing() {
  const [hovered, setHovered] = useState(null);
  const [platformHovered, setPlatformHovered] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleGoogleSignIn = async () => {
    if (!supabase) {
      window.alert(
        "Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.",
      );
      return;
    }

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div
      ref={scrollRef}
      style={{
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: "#0a0a0a",
        minHeight: "100vh",
        overflowX: "hidden",
        color: "#fff",
        scrollSnapType: "none",
      }}
    >
      {/* SECTION 1 — HERO */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden",
          scrollSnapAlign: "start",
        }}
      >
        {/* NAVBAR */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 52px",
            background: "rgba(10,10,10,0.82)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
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
                width: 45,
                height: 45,
                borderRadius: 9,
                objectFit: "contain",
                display: "block",
              }}
            />
            Ad it
          </div>

          <div style={{ display: "flex", gap: 36 }}>
            {["Features", "How It Works", "Pricing", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#fff")}
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(255,255,255,0.5)")
                }
              >
                {link}
              </a>
            ))}
          </div>

          <button
            onClick={
              user
                ? () => (window.location.href = "/dashboard")
                : handleGoogleSignIn
            }
            style={{
              background: "#fff",
              color: "#000",
              border: "none",
              borderRadius: 999,
              padding: "10px 24px",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              transition: "opacity 0.18s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {user ? "Dashboard →" : "Start for free →"}
          </button>
        </nav>

        {/* HERO TEXT */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 10,
            position: "relative",
            paddingTop: 110,
            opacity: Math.max(0, 1 - scrollProgress * 2.5),
            transform: `translateY(${-scrollProgress * 50}px)`,
          }}
        >
          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.06,
              color: "#fff",
              textAlign: "center",
              marginBottom: 22,
              maxWidth: 1000,
              letterSpacing: "-0.035em",
              padding: "0 24px",
            }}
          >
            Create AI UGC Ads that
            <br />
            Actually Convertes
          </h1>

          <p
            style={{
              fontSize: "clamp(1rem, 1.8vw, 1.18rem)",
              color: "rgba(255,255,255,0.48)",
              textAlign: "center",
              lineHeight: 1.75,
              maxWidth: 460,
              marginBottom: 30,
              padding: "0 24px",
            }}
          >
            Turn a simple prompt into scroll-stopping creator content in
            seconds.
            <br />
            No creators. No filming. No editing.
          </p>

          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              padding: "0 24px",
            }}
          >
            {user ? (
              <button
                onClick={() => (window.location.href = "/dashboard")}
                style={{
                  background: "#fff",
                  color: "#000",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 24px",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "opacity 0.18s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <img
                  src={user.user_metadata?.avatar_url}
                  alt=""
                  style={{ width: 22, height: 22, borderRadius: "50%" }}
                />
                Dashboard →
              </button>
            ) : (
              <button
                onClick={handleGoogleSignIn}
                style={{
                  background: "#fff",
                  color: "#000",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 24px",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "opacity 0.18s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Start for free →
              </button>
            )}

            <button
              style={{
                background: "transparent",
                color: "rgba(255,255,255,0.7)",
                border: "1.5px solid rgba(255,255,255,0.18)",
                borderRadius: 999,
                padding: "14px 34px",
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
              }}
            >
              Watch Demo
            </button>
          </div>
        </div>

        {/* FAN CARDS */}
        <div
          style={{
            position: "absolute",
            top: 390,
            bottom: 0,
            left: 0,
            right: 0,
            height: "55vh",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "visible",
            zIndex: 5,
            maskImage: "linear-gradient(to bottom, transparent 0%, black 25%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 25%)",
          }}
        >
          {FAN_CARDS.map((card, i) => {
            const isCenter = i === CENTER;
            const isHovered = hovered === i;
            const dist = Math.abs(i - CENTER);
            const baseX = getBaseX(i);
            const scrollShiftX =
              scrollProgress * (baseX - getBaseX(0)) * 0.5 -
              scrollProgress * window.innerWidth * 0.3;
            const scrollScale = 1 - scrollProgress * 0.35;
            const scrollY = scrollProgress * 80;
            const hoverLift = isHovered && scrollProgress < 0.1 ? -32 : 0;
            const hoverScale = isHovered && scrollProgress < 0.1 ? 1.07 : 1;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  bottom: 0,
                  width: CARD_W,
                  height: CARD_H,
                  borderRadius: 20,
                  overflow: "hidden",
                  backgroundColor: card.bg,
                  transform: `translateX(${baseX + scrollShiftX}px) translateY(${scrollY + hoverLift}px) scale(${scrollScale * hoverScale})`,
                  transformOrigin: "bottom center",
                  boxShadow: isHovered
                    ? "0 32px 80px rgba(0,0,0,0.8)"
                    : `0 ${20 + dist * 4}px ${60 + dist * 8}px rgba(0,0,0,0.65)`,
                  zIndex: isHovered ? 30 : isCenter ? 14 : 14 - dist * 2,
                  transition:
                    scrollProgress > 0
                      ? "transform 0.05s linear, box-shadow 0.3s ease"
                      : "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease",
                  cursor: "pointer",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <img
                  src={card.img}
                  alt="UGC Ad"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    filter: `brightness(${isCenter ? 1 : 0.55 + (CENTER - dist) * 0.1})`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2 — DASHBOARD */}
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 40px",
          background: "#0a0a0a",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: 60,
            maxWidth: 900,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 14,
              marginBottom: 16,
            }}
          >
            AI Powered Analytics
          </p>

          <h2
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Track each and every step
            <br />
            of your UGC ads
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "1.1rem",
              maxWidth: 650,
              margin: "0 auto",
            }}
          >
            Monitor clicks, engagement, conversions and performance from one
            dashboard.
          </p>
        </div>

        <img
          src="/images/dashboard.png"
          alt="Dashboard"
          style={{
            width: "100%",
            maxWidth: 1200,
            borderRadius: 24,
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
          }}
        />
      </div>
      <div
        style={{
          textAlign: "center",
          marginBottom: 70,
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 15,
            marginBottom: 50,
          }}
        >
          Sellers using Ad it for these platforms
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 80,
            marginBottom: 60,
          }}
        >
          {PLATFORMS.map((platform, i) => (
            <img
              key={i}
              src={platform.logo}
              alt={platform.name}
              style={{
                height: 59,
                width: "auto",
                objectFit: "contain",
                opacity: 1.75,
              }}
            />
          ))}
        </div>
      </div>

      {/* SECTION 4 — URL TO UGC */}
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          padding: "120px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#0a0a0a",
        }}
      >
        <div
          style={{
            textAlign: "center",
            maxWidth: 1900,
            marginBottom: 80,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 14,
              marginBottom: 18,
              letterSpacing: 1,
            }}
          >
            AI PRODUCT TO UGC ENGINE
          </p>

          <h2
            style={{
              fontSize: "clamp(2.8rem,5vw,4.5rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: 24,
            }}
          >
            From Product URL To Revenue Ads
            <br />
            In Under 60 Seconds
          </h2>

          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "1.15rem",
              maxWidth: 700,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Paste any Amazon, Shopify, Flipkart, Walmart, Temu or product page
            URL and let AI instantly generate creator-style UGC ads, scripts,
            hooks and videos.
          </p>
        </div>

        {/* DEMO BOX — LEFT: 3 features, RIGHT: input + upload */}
        <div
          style={{
            width: "100%",
            maxWidth: 1100,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
            marginBottom: 90,
            alignItems: "stretch",
          }}
        >
          {/* LEFT — 3 feature cards */}
          <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
            {[
              {
                icon: "🔗",
                title: "Product URL → UGC Ad",
                desc: "Paste any product URL and AI automatically extracts images, details and selling points.",
              },
              {
                icon: "🖼",
                title: "Product Image → UGC Ad",
                desc: "Upload a product image and AI creates realistic creator-style videos and scripts instantly.",
              },
              {
                icon: "⚡",
                title: "TikTok Hook",
                desc: "Create multiple hooks, scripts, voiceovers and UGC videos without creators or filming.",
              },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 24,
                  padding: 28,
                }}
              >
                <h3 style={{ fontSize: 17, marginBottom: 10, fontWeight: 700 }}>
                  {f.icon} {f.title}
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 14,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT — URL input + upload + button */}
          <div
            style={{
              borderRadius: 28,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: 40,
              backdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "#111",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 18,
                padding: "18px 22px",
                color: "rgba(255,255,255,0.5)",
                marginBottom: 22,
                fontSize: 14,
              }}
            >
              https://amazon.com/product/...
            </div>

            <div
              style={{
                textAlign: "center",
                margin: "28px 0",
                color: "rgba(255,255,255,0.3)",
                fontSize: 13,
                letterSpacing: 2,
              }}
            >
              OR
            </div>

            <div
              style={{
                border: "2px dashed rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: "44px 30px",
                textAlign: "center",
                color: "rgba(255,255,255,0.5)",
                fontSize: 15,
              }}
            >
              🖼 Upload Product Image
              <br />
              <span style={{ fontSize: 13, opacity: 0.7 }}>
                Drag & Drop or Click to Upload
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 32,
              }}
            >
              <button
                style={{
                  background: "#fff",
                  color: "#000",
                  border: "none",
                  borderRadius: 999,
                  padding: "16px 38px",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Generate UGC Ad →
              </button>
            </div>
          </div>
        </div>

        {/* CREATE ONCE. PUBLISH EVERYWHERE. */}
        <div
          style={{
            width: "100%",
            margin: "120px auto 0",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto 50px",
              padding: "0 40px",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(3rem,6vw,5rem)",
                fontWeight: 900,
                lineHeight: 1,
                marginBottom: 24,
              }}
            >
              Create Once.
              <br />
              Publish Everywhere.
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "1.15rem",
                maxWidth: 700,
                margin: "0 auto",
                lineHeight: 1.8,
              }}
            >
              Generate your UGC ad once and instantly publish it across every
              platform with AI captions, hashtags, automation and scheduling.
            </p>
          </div>

          <div
            style={{
              width: "100vw",
              marginLeft: "calc(50% - 50vw)",
              marginRight: "calc(50% - 50vw)",
            }}
          >
            <img
              src="/images/platform.png"
              alt="Publish everywhere"
              style={{
                width: "100%",
                display: "block",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>

      {/* PRICING SECTION */}
      <section
        style={{
          width: "100%",
          padding: "100px 40px",
          background: "#0a0a0a",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 800,
            height: 400,
            background:
              "radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Heading */}
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            textAlign: "center",
            marginBottom: 70,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.35)",
              marginBottom: 16,
              letterSpacing: 2.5,
              fontSize: 12,
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            SIMPLE PRICING
          </p>

          <h2
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: 24,
              color: "#fff",
              letterSpacing: "-0.03em",
            }}
          >
            Simple Pricing.
            <br />
            Serious Results.
          </h2>

          <p
            style={{
              maxWidth: 580,
              margin: "0 auto",
              color: "rgba(255,255,255,0.45)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
            }}
          >
            Generate UGC videos, AI images, captions, hashtags and automate your
            entire content workflow from one dashboard.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 18,
            maxWidth: 980,
            margin: "0 auto",
            alignItems: "stretch",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* ── STARTER ── */}
          <div
            style={{
              position: "relative",
              padding: 30,
              borderRadius: 28,
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow:
                "0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              minHeight: 620,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -120,
                left: -120,
                width: 300,
                height: 300,
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <h3
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
                margin: 0,
              }}
            >
              Starter
            </h3>
            <div
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#fff",
                marginTop: 14,
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              $5
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.45)",
                marginTop: 8,
                marginBottom: 24,
                fontSize: 13,
              }}
            >
              One Time Payment
            </p>

            <div
              style={{
                display: "grid",
                gap: 10,
                flex: 1,
                fontSize: 13.5,
                color: "#fff",
              }}
            >
              {[
                "7 UGC Images",
                "1 AI Avator",
                "1 Product Catelog",
                "HD Export",
              ].map((f) => (
                <div
                  key={f}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <span
                    style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}
                  >
                    ✓
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.75)" }}>{f}</span>
                </div>
              ))}
              {[
                "AI Script Generation",
                "URL to UGC ADs",
                "AI Hashtags",
                "Social Publishing",
                "Analytics",
                "Automation",
              ].map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: 0.22,
                  }}
                >
                  <span style={{ fontSize: 13 }}>✕</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                width: "100%",
                marginTop: 26,
                padding: "14px 0",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "transparent",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }}
            >
              Get Started
            </button>
          </div>

          {/* ── PRO ── */}
          <div
            style={{
              position: "relative",
              padding: 30,
              borderRadius: 28,
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow:
                "0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              minHeight: 620,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "#fff",
                color: "#000",
                padding: "6px 12px",
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 10,
                letterSpacing: 1.1,
              }}
            >
              MOST POPULAR
            </div>

            <div
              style={{
                position: "absolute",
                top: -100,
                right: -100,
                width: 320,
                height: 320,
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <h3
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
                margin: 0,
              }}
            >
              Pro
            </h3>
            <div
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#fff",
                marginTop: 14,
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              $29
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                marginTop: 8,
                marginBottom: 24,
                fontSize: 13,
              }}
            >
              Per Month
            </p>

            <div
              style={{
                display: "grid",
                gap: 10,
                flex: 1,
                fontSize: 13.5,
                color: "#fff",
              }}
            >
              {[
                "1000 AI UGC Credits",
                "Images/Videos Both",
                "6 AI Avators",
                "7 Product Catelogs",
                "URL to UGC ADs",
                "Weekley Marketing Blogs",
                "50+ AI AD Template",
                "AI UGC Script Enhancer",
                "Analytics Dashboard",
              ].map((f) => (
                <div
                  key={f}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <span
                    style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}
                  >
                    ✓
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.85)" }}>{f}</span>
                </div>
              ))}
              {[
                "20 GB Storage",
                "Caption Langugae Support",
                "ADs Automation",
              ].map((f) => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: 0.22,
                  }}
                >
                  <span style={{ fontSize: 13 }}>✕</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                width: "100%",
                marginTop: 26,
                padding: "14px 0",
                borderRadius: 999,
                border: "none",
                background: "#fff",
                color: "#000",
                fontWeight: 800,
                fontSize: 14,
                cursor: "pointer",
                transition: "opacity 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.88";
                e.currentTarget.style.transform = "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Start For Free
            </button>
          </div>

          {/* ── MAX ── */}
          <div
            style={{
              position: "relative",
              padding: 30,
              borderRadius: 28,
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow:
                "0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              minHeight: 620,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -120,
                left: -120,
                width: 300,
                height: 300,
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <h3
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
                margin: 0,
              }}
            >
              Max
            </h3>
            <div
              style={{
                fontSize: 52,
                fontWeight: 900,
                color: "#fff",
                marginTop: 14,
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              $99
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.45)",
                marginTop: 8,
                marginBottom: 24,
                fontSize: 13,
              }}
            >
              Per Month
            </p>

            <div
              style={{
                display: "grid",
                gap: 10,
                flex: 1,
                fontSize: 13.5,
                color: "#fff",
              }}
            >
              {[
                "All in Pro",
                "5000 AI UGC Image Credits",
                "10 Video Generation",
                "Product URL to UGC ADs",
                "Product Image to UGC ADs",
                "Unlimited Product Catelogs",
                "200+ AI Template With Category",
                "75+ Caption Langugae Support",
                "ADs Automation(X, Reddit, Etc.)",
                "MAX UGC Script Enhancer",
                "20 GB Storage",
                "Unlimited Exports",
              ].map((f) => (
                <div
                  key={f}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <span
                    style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}
                  >
                    ✓
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.75)" }}>{f}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                width: "100%",
                marginTop: 26,
                padding: "14px 0",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "transparent",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* CONNECT SECTION */}
      <section
        style={{
          width: "100%",
          padding: "32px 0 0",
          background: "#0a0a0a",
          position: "relative",
        }}
      >
        <img
          src="/images/connect.png"
          alt="Ad it integrations"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "70vh",
            display: "block",
            objectFit: "cover",
          }}
        />
      </section>

      {/* FOOTER */}
      <footer
        style={{
          width: "100%",
          background: "#0a0a0a",
          color: "#fff",
          padding: "56px 32px 18px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1240,
            margin: "0 auto",
          }}
        >
          {/* TOP FOOTER */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
              gap: 32,
              paddingBottom: 36,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* BRAND */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginBottom: 16,
                }}
              >
                <img
                  src="/images/logo.png"
                  alt="Ad it logo"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    objectFit: "contain",
                  }}
                />
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Ad it
                </span>
              </div>

              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  maxWidth: 300,
                  margin: 0,
                }}
              >
                The AI operating system for UGC ads. Create, publish, automate
                and scale performance content from one dashboard.
              </p>
            </div>

            {/* PRODUCT */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 18,
                  fontWeight: 700,
                }}
              >
                Product
              </p>

              <div style={{ display: "grid", gap: 12 }}>
                {[
                  "Analytics",
                  "UGC Generator",
                  "AI UGC Images",
                  "AI UGC Videos",
                  "Social connectors",
                  "Pricing",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    style={{
                      color: "rgba(255,255,255,0.68)",
                      textDecoration: "none",
                      fontSize: 14,
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* INTEGRATIONS */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 18,
                  fontWeight: 700,
                }}
              >
                Integrations
              </p>

              <div style={{ display: "grid", gap: 12 }}>
                {[
                  "X",
                  "Shopify",
                  "Amazon",
                  "Flipkart",
                  "Walmart",
                  "Instagram",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    style={{
                      color: "rgba(255,255,255,0.68)",
                      textDecoration: "none",
                      fontSize: 14,
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* RESOURCES */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 18,
                  fontWeight: 700,
                }}
              >
                Resources
              </p>

              <div style={{ display: "grid", gap: 12 }}>
                {[
                  "Free visibility audit",
                  "Methodology",
                  "UGC playbook",
                  "Templates",
                  "Blog",
                ].map((item) => (
                  <a
                    key={item}
                    href="#"
                    style={{
                      color: "rgba(255,255,255,0.68)",
                      textDecoration: "none",
                      fontSize: 14,
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            {/* COMPANY */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: 18,
                  fontWeight: 700,
                }}
              >
                Company
              </p>

              <div style={{ display: "grid", gap: 12 }}>
                {["About", "Contact", "ZyroAi.com", "Overlayed.shop"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#"
                      style={{
                        color: "rgba(255,255,255,0.68)",
                        textDecoration: "none",
                        fontSize: 14,
                      }}
                    >
                      {item}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 14,
              paddingTop: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "rgba(255,255,255,0.45)",
                fontSize: 13,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#38d27a",
                  boxShadow: "0 0 10px rgba(56,210,122,0.55)",
                  display: "inline-block",
                }}
              />
              All systems operational
            </div>

            <div
              style={{
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
                color: "rgba(255,255,255,0.38)",
                fontSize: 13,
              }}
            >
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                Privacy
              </a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                Terms
              </a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                DPA
              </a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                Security
              </a>
            </div>

            <div
              style={{
                display: "flex",
                gap: 14,
                alignItems: "center",
                flexWrap: "wrap",
                color: "rgba(255,255,255,0.38)",
                fontSize: 13,
              }}
            >
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                Twitter
              </a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                LinkedIn
              </a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>
                GitHub
              </a>
              <span>· © 2026 Ad it</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
