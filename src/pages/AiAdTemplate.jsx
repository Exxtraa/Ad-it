import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

const TEMPLATE_EXAMPLES = [
  {
    id: 1,
    title: "Skincare UGC Hook",
    niche: "Beauty",
    prompt:
      "Create a vertical UGC ad for a skincare serum with clean bathroom lighting, close-up product shots, creator-style selfie framing, realistic skin texture, soft neutral palette, premium but natural tone.",
    images: [
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 2,
    title: "Fitness Product Testimonial",
    niche: "Fitness",
    prompt:
      "Generate a high-converting fitness UGC ad with energetic home-gym setting, creator speaking to camera, quick before-after framing, product-in-hand shots, bold confidence and real user vibe.",
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 3,
    title: "Coffee Product Review",
    niche: "Food",
    prompt:
      "Make a cozy creator-style coffee product ad in kitchen setting, handheld cup shots, warm morning sunlight, lifestyle framing, authentic review-style storytelling, modern premium home aesthetic.",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 4,
    title: "SaaS Founder Style Ad",
    niche: "SaaS",
    prompt:
      "Create a SaaS founder-led ad with modern office setup, laptop screen in frame, direct-to-camera script, startup energy, polished casual wardrobe, crisp lighting, premium tech brand feel.",
    images: [
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 5,
    title: "Pet Product Social Ad",
    niche: "Pets",
    prompt:
      "Generate a playful pet product ad with dog owner creator, indoor home environment, cheerful natural light, product demo moments, relatable reaction cuts, cute but premium social content feel.",
    images: [
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1450778869180-41d0601e046e?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 6,
    title: "Fashion Try-On UGC",
    niche: "Fashion",
    prompt:
      "Create a fashion UGC ad with mirror selfie angles, outfit transitions, creator confidence, neutral interior background, luxury social aesthetic, smooth editorial composition and real review energy.",
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 7,
    title: "Tech Gadget Unboxing",
    niche: "Tech",
    prompt:
      "Produce a sleek tech gadget UGC ad with desk setup visuals, close-up product handling, unboxing sequence, glowing monitor background, premium creator studio framing and fast conversion-focused flow.",
    images: [
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 8,
    title: "Home Decor Product Reel",
    niche: "Home",
    prompt:
      "Generate a home decor UGC reel with stylish apartment background, product-in-space showcase, lifestyle walkthrough framing, warm daylight, elegant creator voice and premium aspirational mood.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
    ],
  },
];

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

const fallbackColors = {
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

export default function AiAdTemplate(props) {
  let themeData = null;

  try {
    themeData = useTheme();
  } catch (error) {
    themeData = null;
  }

  const colors = props?.colors || themeData?.colors || fallbackColors;

  const [activeSlides, setActiveSlides] = useState(
    TEMPLATE_EXAMPLES.reduce((acc, item) => {
      acc[item.id] = 0;
      return acc;
    }, {})
  );

  const [copiedId, setCopiedId] = useState(null);

  const handleDotClick = (templateId, imageIndex) => {
    setActiveSlides((prev) => ({
      ...prev,
      [templateId]: imageIndex,
    }));
  };

  const handleCopy = async (prompt, id) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = prompt;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch (error) {
      console.error("Copy failed", error);
    }
  };

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: colors.bg,
        color: colors.textSoft,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }

        .template-card:hover {
          border-color: ${colors.purpleBorder} !important;
          background: ${colors.softPanel} !important;
          transform: translateY(-2px);
        }

        .copy-btn:hover {
          background: ${colors.hover} !important;
          color: ${colors.text} !important;
        }

        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${colors.textFaint}; border-radius: 999px; }

        .templates-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
          align-items: start;
        }

        @media (max-width: 1400px) {
          .templates-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        @media (max-width: 1100px) {
          .templates-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 800px) {
          .templates-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .templates-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .ai-template-header {
            padding: 14px 16px !important;
          }

          .ai-template-body {
            padding: 16px !important;
          }

          .ai-template-title {
            font-size: 17px !important;
          }

          .ai-template-subtitle {
            font-size: 12px !important;
            line-height: 1.55 !important;
          }

          .ai-template-card {
            padding: 10px !important;
          }
        }
      `}</style>

      <header
        className="ai-template-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
          borderBottom: `1px solid ${colors.border}`,
          flexShrink: 0,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h1
            className="ai-template-title"
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: colors.text,
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            AI Ad Templates
          </h1>
          <p
            className="ai-template-subtitle"
            style={{
              margin: "6px 0 0",
              fontSize: 12.5,
              color: colors.textMuted,
            }}
          >
            8 examples, 4 preview images each, and one-click prompt copy.
          </p>
        </div>
      </header>

      <div className="ai-template-body" style={{ flex: 1, overflowY: "auto", padding: "18px 24px 24px" }}>
        <div className="templates-grid">
          {TEMPLATE_EXAMPLES.map((item) => {
            const activeIndex = activeSlides[item.id];
            const activeImage = item.images[activeIndex];

            return (
              <div
                key={item.id}
                className="template-card ai-template-card"
                style={{
                  background: colors.softPanel,
                  border: `1px solid ${colors.cardBorder}`,
                  borderRadius: 16,
                  padding: 12,
                  transition: "all 0.16s ease",
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    aspectRatio: "4 / 5",
                    borderRadius: 12,
                    overflow: "hidden",
                    background: colors.inputBg,
                    marginBottom: 11,
                    position: "relative",
                  }}
                >
                  <img
                    src={activeImage}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      left: 10,
                      right: 10,
                      bottom: 10,
                      display: "flex",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    {item.images.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDotClick(item.id, index)}
                        style={{
                          width: activeIndex === index ? 16 : 7,
                          height: 7,
                          borderRadius: 999,
                          border: "none",
                          background:
                            activeIndex === index
                              ? colors.text
                              : "rgba(255,255,255,0.42)",
                          cursor: "pointer",
                          transition: "all 0.18s ease",
                          padding: 0,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      padding: "4px 8px",
                      borderRadius: 999,
                      background: colors.purpleSoft,
                      color: colors.purpleText,
                      fontSize: 10.5,
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    {item.niche}
                  </div>

                  <h3
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: colors.text,
                      lineHeight: 1.35,
                      marginBottom: 8,
                      marginTop: 0,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontSize: 11.5,
                      lineHeight: 1.6,
                      color: colors.textMuted,
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      minHeight: 74,
                      margin: 0,
                    }}
                  >
                    {item.prompt}
                  </p>
                </div>

                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(item.prompt, item.id)}
                  style={{
                    width: "100%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: `1px solid ${colors.border}`,
                    background:
                      copiedId === item.id ? colors.purpleSoft : colors.inputBg,
                    color:
                      copiedId === item.id
                        ? colors.purpleText
                        : colors.textSoft,
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 700,
                    transition: "all 0.16s ease",
                  }}
                >
                  <CopyIcon />
                  {copiedId === item.id ? "Prompt Copied" : "Copy Prompt"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}