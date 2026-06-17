import { createContext, useContext, useMemo, useState } from "react";

const ThemeContext = createContext(null);

const themeMap = {
  dark: {
    bg: "#0a0a0a",
    sidebar: "#0a0a0a",
    panel: "#0f0f10",
    softPanel: "rgba(255,255,255,0.022)",
    border: "rgba(255,255,255,0.055)",
    text: "#ffffff",
    textSoft: "rgba(255,255,255,0.82)",
    textMuted: "rgba(255,255,255,0.45)",
    textFaint: "rgba(255,255,255,0.28)",
    hover: "rgba(255,255,255,0.05)",
    selectedBg: "#ffffff",
    selectedText: "#000000",
    inputBg: "rgba(255,255,255,0.03)",
    cardBorder: "rgba(255,255,255,0.065)",
    purpleSoft: "rgba(167,139,250,0.10)",
    purpleBorder: "rgba(167,139,250,0.16)",
    purpleText: "#c4b5fd",
    scrollbar: "rgba(255,255,255,0.08)",
    greenLine: "#4ade80",
  },
  light: {
    bg: "#f5f5f5",
    sidebar: "#ffffff",
    panel: "#ffffff",
    softPanel: "rgba(0,0,0,0.024)",
    border: "rgba(0,0,0,0.08)",
    text: "#111111",
    textSoft: "rgba(0,0,0,0.82)",
    textMuted: "rgba(0,0,0,0.50)",
    textFaint: "rgba(0,0,0,0.30)",
    hover: "rgba(0,0,0,0.045)",
    selectedBg: "#000000",
    selectedText: "#ffffff",
    inputBg: "rgba(0,0,0,0.03)",
    cardBorder: "rgba(0,0,0,0.08)",
    purpleSoft: "rgba(124,58,237,0.08)",
    purpleBorder: "rgba(124,58,237,0.14)",
    purpleText: "#7c3aed",
    scrollbar: "rgba(0,0,0,0.12)",
    greenLine: "#22c55e",
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const colors = themeMap[theme] || themeMap.dark;

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      colors,
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}