"use client";

import React, { useState, useEffect, useCallback } from "react";
import { GridBackground } from "@/components/home/GridBackground";
import { ScrollProgress } from "@/components/home/ScrollProgress";
import { SiteHeader, NavRoute } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { HomeView } from "@/components/views/HomeView";
import { LegalModals, ModalType } from "@/components/legal/LegalModals";
import { CookieConsentBanner } from "@/components/legal/CookieConsentBanner";

/** Hash aliases that resolve to a section id on the Home page. */
const HASH_ALIASES: Record<string, string> = {
  events: "trust",
  "products-learn": "products-writeups",
  products: "products",
  solutions: "solutions",
  home: "home",
};

/** Which header link is highlighted while each section is in view. */
const SECTION_ROUTE: Record<string, NavRoute> = {
  home: "home",
  products: "products",
  solutions: "solutions",
  trust: "home",
  about: "home",
};

function scrollToSection(id: string, behavior: ScrollBehavior = "smooth") {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  // scroll-margin-top on the target (home.css) offsets the fixed header.
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}

export default function HomePage() {
  const [currentRoute, setCurrentRoute] = useState<NavRoute>("home");
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((msg: string, duration = 3500) => {
    setToastMessage(msg);
    setToastVisible(true);
    const t = setTimeout(() => {
      setToastVisible(false);
    }, duration);
    return () => clearTimeout(t);
  }, []);

  const handleNavigate = useCallback((route: NavRoute, targetId?: string) => {
    if (route === "support" || route === "contact") {
      window.location.href = route === "contact" ? "/support#contact" : "/support";
      return;
    }
    const target = targetId ?? route;
    setCurrentRoute(route);
    window.history.pushState(null, "", `#${target}`);
    // Let any state-driven layout settle before measuring.
    setTimeout(() => scrollToSection(target), 30);
  }, []);

  // Deep links and back/forward: #products-ctf, #solutions-colleges, #events ...
  useEffect(() => {
    const handleHash = (initial: boolean) => {
      const raw = window.location.hash.replace("#", "");
      if (!raw) return;
      if (raw === "contact") {
        window.location.href = "/support#contact";
        return;
      }
      const target = HASH_ALIASES[raw] ?? raw;
      setTimeout(() => scrollToSection(target, initial ? "auto" : "smooth"), initial ? 120 : 30);
    };

    handleHash(true);
    const onHashChange = () => handleHash(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Scroll-spy: keep the header highlight in step with the section in view.
  useEffect(() => {
    const ids = Object.keys(SECTION_ROUTE);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const route = SECTION_ROUTE[entry.target.id];
          if (route) setCurrentRoute(route);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ===== GRID BACKGROUND ===== */}
      <GridBackground />
      <ScrollProgress />

      {/* ===== SITE HEADER ===== */}
      <SiteHeader currentRoute={currentRoute} onNavigate={handleNavigate} />

      {/* ===== HOME (Products and Solutions now live here) ===== */}
      <main>
        <HomeView isActive onNavigate={handleNavigate} onShowToast={showToast} />
      </main>

      {/* ===== MIRRORED FOOTER ===== */}
      <Footer
        onNavigate={handleNavigate}
        onOpenModal={(modal) => setActiveModal(modal)}
        onShowToast={showToast}
      />

      {/* ===== LEGAL MODALS ===== */}
      <LegalModals activeModal={activeModal} onClose={() => setActiveModal(null)} />

      {/* ===== TOAST NOTIFICATION ===== */}
      <div id="toast" className={toastVisible ? "show" : ""} aria-live="polite">
        {toastMessage}
      </div>
      {/* ===== COOKIE CONSENT BANNER ===== */}
      <CookieConsentBanner onOpenCookiePolicy={() => setActiveModal("cookie")} />
    </>
  );
}
