"use client";

import { useEffect } from "react";

export default function RootRedirectPage() {
  useEffect(() => {
    window.location.replace("/fa/");
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <a href="/fa/" style={{ color: "#e2e8f0", textDecoration: "none" }}>
        Redirecting to portfolio…
      </a>
    </main>
  );
}
