"use client";

import React, { useState, useEffect } from "react";
import { Cookie, ShieldCheck, X, ChevronRight } from "lucide-react";

interface CookieConsentBannerProps {
  onOpenCookiePolicy?: () => void;
  className?: string;
}

export function CookieConsentBanner({ onOpenCookiePolicy, className = "" }: CookieConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const localConsent = localStorage.getItem("exo_cookie_consent");
      const hasCookieConsent = document.cookie
        .split(";")
        .some((c) => c.trim().startsWith("exo_cookie_consent="));

      if (!localConsent && !hasCookieConsent) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const recordConsent = (value: "accepted" | "essential_only" | "rejected") => {
    try {
      localStorage.setItem("exo_cookie_consent", value);

      let domainSuffix = "";
      if (typeof window !== "undefined") {
        const host = window.location.hostname.toLowerCase().split(":")[0].trim();
        if (host === "exoquest.dev" || host.endsWith(".exoquest.dev")) {
          // Only apply domain suffix on official domain
          domainSuffix = "; domain=.exoquest.dev";
        }
      }

      document.cookie = `exo_cookie_consent=${value}; path=/; max-age=31536000; SameSite=Lax${domainSuffix}`;
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and Privacy Preferences"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-md w-[calc(100vw-2rem)] sm:w-[420px] transition-all duration-300 animate-slide-up pointer-events-auto ${className}`}
    >
      <div className="relative rounded-2xl border border-purple-500/20 bg-[#0c0e14]/98 shadow-[0_12px_32px_rgba(0,0,0,0.65)] p-5 sm:p-6 text-slate-200 transition-all">
        {/* Top Header Row with Dedicated Close/Reject Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-purple-500/10 text-purple-400 border-purple-500/20">
              <Cookie size={18} className="text-purple-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight text-white">
                  Cookie Preferences
                </h3>
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              </div>
              <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                <ShieldCheck size={12} className="text-purple-400" />
                Essential &amp; functional cookies
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => recordConsent("rejected")}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            aria-label="Close and reject non-essential cookies"
            title="Close and reject cookies"
          >
            <X size={15} />
          </button>
        </div>

        {/* Description Body */}
        <p className="mt-3.5 text-xs text-slate-300 leading-relaxed">
          ExoQuest uses strictly necessary cookies for session authorization, cross-service authentication, and anti-CSRF protection. We never use third-party marketing or tracking cookies.
        </p>

        {/* Action Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 pt-1">
          {onOpenCookiePolicy && (
            <button
              type="button"
              onClick={onOpenCookiePolicy}
              className="flex items-center gap-1 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors cursor-pointer group"
            >
              <span>Read Policy</span>
              <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => recordConsent("essential_only")}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => recordConsent("accepted")}
              className="rounded-xl px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer bg-purple-600 hover:bg-purple-500 text-white shadow-sm"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
