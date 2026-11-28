"use client";

import React, { useEffect, useRef } from "react";
import { ADDON_SERVICES } from "@/data/addons";

interface AddonsModalProps {
  open: boolean;
  onClose: () => void;
  onInquire: () => void;
}

export function AddonsModal({ open, onClose, onInquire }: AddonsModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="hv-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hv-addons-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hv-modal" ref={panelRef}>
        <button ref={closeRef} type="button" className="hv-modal-close" aria-label="Close Add-On Services" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <h2 id="hv-addons-title">Add-On Services</h2>
        <p>
          Modular competition capabilities engineered to enhance tournament security, candidate engagement, and operational scale.
        </p>
        <ul className="hv-addons">
          {ADDON_SERVICES.map((s) => (
            <li key={s.title} className="hv-addon">
              <span className="hv-addon-icon">{s.icon}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" className="hv-btn hv-btn-primary hv-btn-sm" onClick={onInquire}>
          Inquire with Add-Ons <span className="hv-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
