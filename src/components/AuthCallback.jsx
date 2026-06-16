import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function AuthCallback() {
  useEffect(() => {
    const finishAuth = async () => {
      await supabase.auth.getSession();
      window.location.replace("/dashboard");
    };

    finishAuth();
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a",
        color: "rgba(255,255,255,0.55)",
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
      }}
    >
      Signing you in...
    </div>
  );
}