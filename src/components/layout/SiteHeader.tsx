"use client";

import React, { useState, useEffect } from "react";

export type NavRoute = "home" | "products" | "solutions" | "contact" | "support";

interface SiteHeaderProps {
  currentRoute?: NavRoute;
  onNavigate?: (route: NavRoute, targetId?: string) => void;
}

export function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileOpen]);

  const handleLinkClick = (e: React.MouseEvent, route: NavRoute, targetId?: string) => {
    setIsMobileOpen(false);

    if (route === "support") {
      if (typeof window !== "undefined" && window.location.pathname === "/support") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (onNavigate) {
        e.preventDefault();
        onNavigate("support", targetId);
      }
      return;
    }

    if (typeof window !== "undefined" && window.location.pathname.startsWith("/support")) {
      return;
    }

    if (onNavigate) {
      e.preventDefault();
      onNavigate(route, targetId);
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "header-scrolled scrolled" : ""}`} id="site-header">
        <div className="header-inner">
          <div
            className="brand-identity brand-identity--static cursor-pointer"
            onClick={(e) => handleLinkClick(e, "home")}
          >
            <span className="nav-logo-text">
              <span style={{ color: "var(--accent)" }}>Exo</span>
              <span style={{ color: "white" }}>Quest</span>
            </span>
          </div>

          {/* Primary Desktop Nav */}
          <nav className="site-nav" aria-label="Main Navigation">
            <a
              href="/#home"
              className={`nav-link ${currentRoute === "home" ? "active" : ""}`}
              onClick={(e) => handleLinkClick(e, "home")}
            >
              Home
            </a>
            <a
              href="/#products"
              className={`nav-link ${currentRoute === "products" ? "active" : ""}`}
              onClick={(e) => handleLinkClick(e, "products")}
            >
              Products
            </a>
            <a
              href="/#solutions"
              className={`nav-link ${currentRoute === "solutions" ? "active" : ""}`}
              onClick={(e) => handleLinkClick(e, "solutions")}
            >
              Solutions
            </a>
            <a
              href="/support"
              className={`nav-link ${currentRoute === "support" ? "active" : ""}`}
              onClick={(e) => handleLinkClick(e, "support")}
            >
              Support
            </a>
          </nav>

          {/* Mobile Drawer Action Button */}
          <div className="header-actions">
            <button
              className="mobile-toggle-btn"
              id="mobile-toggle"
              aria-label="Toggle Navigation Drawer"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setIsMobileOpen((prev) => !prev)}
            >
              {isMobileOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${isMobileOpen ? "active open" : ""}`} id="mobile-drawer" aria-hidden={!isMobileOpen}>
        <div className="mobile-nav-group">
          <ul className="mobile-nav-links">
            <li>
              <a
                href="/#home"
                className={`mobile-link ${currentRoute === "home" ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, "home")}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/#products"
                className={`mobile-link ${currentRoute === "products" ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, "products")}
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="/#solutions"
                className={`mobile-link ${currentRoute === "solutions" ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, "solutions")}
              >
                Solutions
              </a>
            </li>
            <li>
              <a
                href="/support"
                className={`mobile-link ${currentRoute === "support" ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, "support")}
              >
                Support
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
