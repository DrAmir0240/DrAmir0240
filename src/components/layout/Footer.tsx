import React from "react";
import { Mail, Phone, Terminal } from "lucide-react";

export function Footer({ locale }: { locale: string }) {
  const currentYear = new Date().getFullYear();
  const isFa = locale === "fa";

  return (
    <footer className="relative border-t border-white/[0.08] mt-24 py-12 bg-[#070405]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.15] flex items-center justify-center shadow-sm">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <div className="text-sm text-slate-400">
            © {currentYear} Amirhossein Omidi.{" "}
            {isFa
              ? "کلیه حقوق برای امیرحسین امیدی محفوظ است."
              : "Senior Backend Engineer & Systems Architect."}
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <a
            href="https://github.com/DrAmir0240"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all font-mono text-xs"
            title="GitHub"
          >
            GitHub
          </a>
          <a
            href="mailto:amirhosseinomidi1383@gmail.com"
            className="inline-flex items-center gap-1.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all font-mono text-xs"
            title="Email"
          >
            <Mail className="w-3.5 h-3.5 text-white" />
            <span>Email</span>
          </a>
          <a
            href="tel:+989012437401"
            className="inline-flex items-center gap-1.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all font-mono text-xs"
            title="Phone"
            dir="ltr"
          >
            <Phone className="w-3.5 h-3.5 text-white" />
            <span>09012437401</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
