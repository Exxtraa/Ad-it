import { useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
import AuthCallback from "./components/AuthCallback";
import Dashboard from "./pages/Dashboard";
import Landing from "./landing";

export default function App() {
  const { user, loading, isAuthenticated } = useAuth();
  const path = window.location.pathname;

  useEffect(() => {
    if (loading) return;

    if (isAuthenticated && path === "/") {
      window.location.replace("/dashboard");
      return;
    }

    if (!isAuthenticated && path === "/dashboard") {
      window.location.replace("/");
      return;
    }
  }, [loading, isAuthenticated, path]);

  if (path === "/auth/callback") {
    return <AuthCallback />;
  }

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

  if (path === "/dashboard") {
    if (!user) return null;
    return <Dashboard />;
  }

  if (path === "/") {
    if (user) return null;
    return <Landing />;
  }

  window.location.replace(user ? "/dashboard" : "/");
  return null;
}