import { useMemo, useState } from "react";
import { MARKETING_BLOGS } from "../content/blogs";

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

export default function MarketingBlog({ theme, colors }) {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const initialVotes = useMemo(() => {
    return MARKETING_BLOGS.reduce((acc, blog) => {
      acc[blog.id] = blog.upvotes || 0;
      return acc;
    }, {});
  }, []);

  const [votes, setVotes] = useState(initialVotes);
  const [voted, setVoted] = useState({});

  const handleUpvote = (id) => {
    if (voted[id]) return;
    setVotes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setVoted((prev) => ({ ...prev, [id]: true }));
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
        button:focus-visible {
          outline: 2px solid #a78bfa;
          outline-offset: 2px;
        }
        .blog-card:hover {
          background: ${colors.hover} !important;
          border-color: ${colors.cardBorder} !important;
        }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: ${colors.border}; border-radius: 999px; }

        @media (max-width: 640px) {
          .blog-header {
            padding: 14px 16px !important;
          }

          .blog-body {
            padding: 16px !important;
          }

          .blog-list-wrap {
            gap: 10px !important;
          }

          .blog-card {
            padding: 14px !important;
          }

          .blog-card-row {
            flex-direction: column !important;
            align-items: stretch !important;
          }

          .blog-card-arrow {
            width: 100% !important;
            height: 36px !important;
            border-radius: 10px !important;
          }

          .blog-article {
            padding: 16px 16px 18px !important;
          }

          .blog-article-title {
            font-size: 22px !important;
            line-height: 1.18 !important;
          }
        }
      `}</style>

      <header
        className="blog-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 24px",
          borderBottom: `1px solid ${colors.border}`,
          flexShrink: 0,
          background: colors.bg,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 10,
              background: colors.softPanel,
              border: `1px solid ${colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.textSoft,
              flexShrink: 0,
            }}
          >
            <BlogIcon />
          </div>

          <div>
            <h1 style={{ fontSize: 19, fontWeight: 700, color: colors.text, letterSpacing: "-0.01em", margin: 0 }}>
              Marketing Blogs
            </h1>
          </div>
        </div>
      </header>

      <div className="blog-body" style={{ flex: 1, overflowY: "auto", padding: "18px 24px 24px" }}>
        {!selectedBlog ? (
          <div
            className="blog-list-wrap"
            style={{
              maxWidth: 860,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {MARKETING_BLOGS.map((blog) => (
              <button
                key={blog.id}
                className="blog-card"
                onClick={() => setSelectedBlog(blog)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "18px 18px",
                  borderRadius: 14,
                  border: `1px solid ${colors.cardBorder}`,
                  background: colors.softPanel,
                  cursor: "pointer",
                  transition: "all 0.16s",
                }}
              >
                <div
                  className="blog-card-row"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 14,
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                      <span
                        style={{
                          padding: "3px 8px",
                          borderRadius: 999,
                          background: colors.purpleSoft,
                          color: colors.purpleText,
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        {blog.category}
                      </span>
                      <span style={{ fontSize: 11.5, color: colors.textFaint }}>
                        {blog.dateLabel || blog.date}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: 17,
                        lineHeight: 1.35,
                        fontWeight: 700,
                        color: colors.text,
                        letterSpacing: "-0.02em",
                        marginBottom: 8,
                        marginTop: 0,
                      }}
                    >
                      {blog.title}
                    </h2>

                    <p
                      style={{
                        fontSize: 13,
                        lineHeight: 1.65,
                        color: colors.textMuted,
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
                        color: colors.textFaint,
                        flexWrap: "wrap",
                      }}
                    >
                      <span>{blog.author}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  <div
                    className="blog-card-arrow"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 10,
                      background: colors.inputBg,
                      border: `1px solid ${colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: colors.textFaint,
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
                border: `1px solid ${colors.border}`,
                background: colors.inputBg,
                color: colors.textSoft,
                cursor: "pointer",
                fontSize: 12.5,
                fontWeight: 500,
              }}
            >
              <ArrowLeftIcon />
              Back to blogs
            </button>

            <article
              className="blog-article"
              style={{
                background: colors.softPanel,
                border: `1px solid ${colors.cardBorder}`,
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
                    background: colors.purpleSoft,
                    color: colors.purpleText,
                    fontSize: 11,
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  {selectedBlog.category}
                </span>

                <h1
                  className="blog-article-title"
                  style={{
                    fontSize: 28,
                    lineHeight: 1.12,
                    fontWeight: 800,
                    color: colors.text,
                    letterSpacing: "-0.035em",
                    marginBottom: 10,
                    marginTop: 0,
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
                    color: colors.textMuted,
                  }}
                >
                  <span>{selectedBlog.author}</span>
                  <span>•</span>
                  <span>{selectedBlog.dateLabel || selectedBlog.date}</span>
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
                      color: colors.textSoft,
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
                  borderTop: `1px solid ${colors.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 12, color: colors.textFaint }}>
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
                    border: `1px solid ${voted[selectedBlog.id] ? colors.purpleBorder : colors.border}`,
                    background: voted[selectedBlog.id] ? colors.purpleSoft : colors.inputBg,
                    color: voted[selectedBlog.id] ? colors.purpleText : colors.textSoft,
                    cursor: voted[selectedBlog.id] ? "default" : "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  <UpvoteIcon />
                  {votes[selectedBlog.id] || 0} {voted[selectedBlog.id] ? "Upvoted" : "Upvote"}
                </button>
              </div>
            </article>
          </div>
        )}
      </div>
    </div>
  );
}