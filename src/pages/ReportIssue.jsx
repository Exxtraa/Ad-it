import { useState } from "react";

const ISSUE_OPTIONS = [
  "Image generation",
  "Video generation",
  "Prompt issue",
  "New feature",
  "Old feature working issue",
  "Button issue",
  "Customize anything personal",
  "Loading issue",
  "Other",
];

function SparkIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.9 5.8H20l-4.8 3.5 1.8 5.7-5-3.6-5 3.6 1.8-5.7L4 8.8h6.1L12 3z" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export default function ReportIssue({ theme, colors }) {
  const [selectedIssue, setSelectedIssue] = useState(ISSUE_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 1800);
    setDescription("");
    setSelectedIssue(ISSUE_OPTIONS[0]);
  };

  return (
    <div
      style={{
        minHeight: "100%",
        background: colors.bg,
        color: colors.text,
        padding: "26px 28px 28px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        transition: "background 0.2s ease, color 0.2s ease",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .field:focus {
          outline: none;
          border-color: ${colors.purpleBorder} !important;
          box-shadow: 0 0 0 3px ${colors.purpleSoft};
        }
        .field::placeholder {
          color: ${colors.textFaint};
        }
        .send-btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
      `}</style>

      <div style={{ maxWidth: 760 }}>
        <div style={{ marginBottom: 18 }}>
          <h1
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: colors.text,
              letterSpacing: "-0.025em",
              marginBottom: 8,
            }}
          >
            Report Issue
          </h1>
          <p
            style={{
              fontSize: 13,
              color: colors.textMuted,
              lineHeight: 1.65,
              maxWidth: 640,
            }}
          >
            Tell us what is not working properly or what you want improved. Choose the issue type and describe it briefly.
          </p>
        </div>

        <div
          style={{
            padding: "16px 18px",
            marginBottom: 11,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 12,
              marginRight: 17,
            }}
          >
            <div
              style={{
                background: colors.inputBg,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                padding: "12px 13px",
              }}
            >
              <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 5 }}>
                Subscription tier
              </div>
              <div style={{ fontSize: 13.5, color: colors.text, fontWeight: 700 }}>Pro</div>
            </div>

            <div
              style={{
                background: colors.inputBg,
                border: `1px solid ${colors.border}`,
                borderRadius: 12,
                padding: "12px 13px",
              }}
            >
              <div style={{ fontSize: 11, color: colors.textFaint, marginBottom: 5 }}>
                Renewal date
              </div>
              <div style={{ fontSize: 13.5, color: colors.text, fontWeight: 700 }}>28 Jun 2026</div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            background: colors.softPanel,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: 18,
            padding: "18px",
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <label
              htmlFor="issueType"
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: colors.textSoft,
                marginBottom: 8,
              }}
            >
              Problem type
            </label>
            <select
              id="issueType"
              className="field"
              value={selectedIssue}
              onChange={(e) => setSelectedIssue(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 13px",
                borderRadius: 12,
                border: `1px solid ${colors.border}`,
                background: colors.inputBg,
                color: colors.text,
                fontSize: 13,
              }}
            >
              {ISSUE_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  style={{
                    background: theme === "light" ? "#ffffff" : "#111111",
                    color: theme === "light" ? "#111111" : "#ffffff",
                  }}
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="issueDescription"
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: colors.textSoft,
                marginBottom: 8,
              }}
            >
              Describe briefly
            </label>
            <textarea
              id="issueDescription"
              className="field"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write the issue briefly so the team can understand what happened..."
              rows={7}
              style={{
                width: "100%",
                resize: "vertical",
                padding: "13px 14px",
                borderRadius: 12,
                border: `1px solid ${colors.border}`,
                background: colors.inputBg,
                color: colors.text,
                fontSize: 13,
                lineHeight: 1.6,
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ fontSize: 11.5, color: sent ? colors.greenLine : colors.textFaint }}>
              {sent ? "Issue sent successfully." : "Your report helps improve the platform."}
            </div>

            <button
              type="submit"
              className="send-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 16px",
                borderRadius: 11,
                border: "none",
                background: "#686666",
                color: "#fff",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.16s ease",
              }}
            >
              <SendIcon />
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}