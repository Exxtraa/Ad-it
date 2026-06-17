import { useState } from "react";

const BLOGS = [
  {
    id: 1,
    title: "Why Short-Form UGC Ads Are Outperforming Polished Brand Creatives",
    excerpt:
      "Consumers are responding more to native-looking creator content than to overproduced ads. The trust gap is now one of the biggest levers in paid social performance.",
    body: [
      "Short-form UGC ads work because they feel like platform content first and advertising second. That lowers resistance and increases watch time in the first three seconds.",
      "The strongest UGC creatives usually open with a direct problem statement, a fast visual hook, and a product payoff early in the script. You do not need cinematic production to make them effective.",
      "For most DTC brands, the winning formula is clarity over polish. Native tone, product-in-use shots, and believable voiceovers consistently beat overly branded creatives."
    ],
    author: "Ad it Editorial",
    readTime: "4 min read",
    date: "Jun 16",
    category: "Performance",
    upvotes: 18,
  },
  {
    id: 2,
    title: "How To Turn One Product Page Into Multiple Winning UGC Angles",
    excerpt:
      "A single product page already contains most of the inputs needed for hooks, objections, problem-solution framing, and testimonial-style ad concepts.",
    body: [
      "Start by extracting the core customer pain point, the primary product promise, and one proof element such as reviews or a measurable outcome. Those three inputs already create several ad directions.",
      "From there, rewrite the message into different angles: problem-first, routine-based, reaction-style, before-and-after, and founder-led. Each angle should still point back to the same product value.",
      "The goal is not to make one perfect ad. The goal is to generate multiple believable creative variants quickly, test them, and scale the message that gets attention and clicks."
    ],
    author: "Ad it Editorial",
    readTime: "6 min read",
    date: "Jun 14",
    category: "Creative Strategy",
    upvotes: 27,
  },
];

function BlogIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function UpvoteIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4l7 10h-4v6H9v-6H5l7-10z" />
    </svg>
  );
}

export default function MarketingBlog() {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [votes, setVotes] = useState(() =>
    BLOGS.reduce((acc, blog) => {
      acc[blog.id] = blog.upvotes;
      return acc;
    }, {})
  );
  const [voted, setVoted] = useState({});

  const handleUpvote = (id) => {
    if (voted[id]) return;
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    setVoted((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div
      style={{
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0a",
        color: "#e2e8f0",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        button:focus-visible {
          outline: 2px solid #a78bfa;
          outline-offset: 2px;
        }
        .blog-card:hover {
          background: rgba(255,255,255,0.04) !important;
          border-color: rgba(255,255,255,0.12) !important;
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 999px; }
      `}</style>

      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.055)",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          
          <div>
            <h1 style={{ fontSize: 19, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em" }}>
              Marketing Blogs
            </h1>
          </div>
        </div>
      </header>

      <div style={{ flex: 1, overflowY: "auto", padding: "18px 24px 24px" }}>
        {!selectedBlog ? (
          <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
            {BLOGS.map((blog) => (
              <button
                key={blog.id}
                className="blog-card"
                onClick={() => setSelectedBlog(blog)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "18px 18px",
                  borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.025)",
                  cursor: "pointer",
                  transition: "all 0.16s",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                      <span
                        style={{
                          padding: "3px 8px",
                          borderRadius: 999,
                          background: "rgba(167,139,250,0.1)",
                          color: "#c4b5fd",
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        {blog.category}
                      </span>
                      <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.28)" }}>{blog.date}</span>
                    </div>

                    <h2
                      style={{
                        fontSize: 17,
                        lineHeight: 1.35,
                        fontWeight: 700,
                        color: "#fff",
                        letterSpacing: "-0.02em",
                        marginBottom: 8,
                      }}
                    >
                      {blog.title}
                    </h2>

                    <p
                      style={{
                        fontSize: 13,
                        lineHeight: 1.65,
                        color: "rgba(255,255,255,0.42)",
                        margin: 0,
                        maxWidth: 680,
                      }}
                    >
                      {blog.excerpt}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginTop: 12,
                        fontSize: 11.5,
                        color: "rgba(255,255,255,0.3)",
                        flexWrap: "wrap",
                      }}
                    >
                      <span>{blog.author}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "rgba(255,255,255,0.25)",
                      flexShrink: 0,
                    }}
                  >
                    <ChevronRightIcon />
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <button
              onClick={() => setSelectedBlog(null)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                marginBottom: 18,
                padding: "7px 11px",
                borderRadius: 9,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                color: "rgba(255,255,255,0.55)",
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: 500,
              }}
            >
              <ArrowLeftIcon />
              Back to blogs
            </button>

            <article
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16,
                padding: "24px 24px 20px",
              }}
            >
              <div style={{ marginBottom: 16 }}>
                <span
                  style={{
                    display: "inline-flex",
                    padding: "4px 9px",
                    borderRadius: 999,
                    background: "rgba(167,139,250,0.1)",
                    color: "#c4b5fd",
                    fontSize: 11,
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  {selectedBlog.category}
                </span>

                <h1
                  style={{
                    fontSize: 28,
                    lineHeight: 1.12,
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: "-0.035em",
                    marginBottom: 10,
                  }}
                >
                  {selectedBlog.title}
                </h1>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flexWrap: "wrap",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.34)",
                  }}
                >
                  <span>{selectedBlog.author}</span>
                  <span>•</span>
                  <span>{selectedBlog.date}</span>
                  <span>•</span>
                  <span>{selectedBlog.readTime}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {selectedBlog.body.map((para, index) => (
                  <p
                    key={index}
                    style={{
                      margin: 0,
                      fontSize: 14,
                      lineHeight: 1.85,
                      color: "rgba(255,255,255,0.72)",
                      maxWidth: 680,
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div
                style={{
                  marginTop: 24,
                  paddingTop: 18,
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.28)" }}>
                  Thanks for reading
                </span>

                <button
                  onClick={() => handleUpvote(selectedBlog.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "8px 12px",
                    borderRadius: 999,
                    border: `1px solid ${voted[selectedBlog.id] ? "rgba(167,139,250,0.24)" : "rgba(255,255,255,0.08)"}`,
                    background: voted[selectedBlog.id] ? "rgba(167,139,250,0.1)" : "rgba(255,255,255,0.03)",
                    color: voted[selectedBlog.id] ? "#c4b5fd" : "rgba(255,255,255,0.58)",
                    cursor: voted[selectedBlog.id] ? "default" : "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  <UpvoteIcon />
                  {votes[selectedBlog.id]} {voted[selectedBlog.id] ? "Upvoted" : "Upvote"}
                </button>
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}