import React from "react";

export const metadata = {
  title: "امیرحسین امیدی | Amirhossein Omidi",
  description: "توسعه‌دهنده‌ی ارشد بک‌اند و معمار سیستم (Python · Rust · AI Systems)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta httpEquiv="refresh" content="0; url=/fa/" />
      </head>
      <body style={{ background: "#070405", color: "#fff", margin: 0 }}>{children}</body>
    </html>
  );
}
