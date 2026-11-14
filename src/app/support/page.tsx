"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { GhostFibers } from "@/components/effects/GhostFibers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { LegalModals, ModalType } from "@/components/legal/LegalModals";
import { useServiceLinks } from "@/config/links";
import { SUPPORT_CATEGORIES, PLATFORM_DOCUMENTATION } from "@/config/supportData";
import { Tilt } from "@/components/ui/tilt";
import { Spotlight } from "@/components/ui/spotlight";
import {
  BookOpen,
  HelpCircle,
  Headphones,
  Bug,
  Flag,
  Swords,
  FileText,
  ArrowRight,
  ChevronDown,
  Mail,
  Send,
  X,
  CheckCircle2,
  LifeBuoy,
  ShieldCheck,
} from "lucide-react";

export default function SupportPage() {
  const links = useServiceLinks();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  // Categorized Accordion State:
  // - All categories are collapsed by default (empty Set)
  // - Multiple categories can be expanded simultaneously
  // - Only one question can be active at a time across the entire page
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const toggleQuestion = (questionId: string) => {
    setActiveQuestionId((prev) => (prev === questionId ? null : questionId));
  };

  // Platform Documentation Accordion State
  const [activeDocId, setActiveDocId] = useState<string | null>(null);

  const toggleDoc = (docId: string) => {
    setActiveDocId((prev) => (prev === docId ? null : docId));
  };

  // Contact / Issue Form Modal State
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactType, setContactType] = useState<"general" | "bug" | "competition" | "practices">("general");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);

  // Knowledge Base Docs Modal State
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);

  // Inline Get In Touch Form State (bottom of Support page)
  const [touchName, setTouchName] = useState("");
  const [touchEmail, setTouchEmail] = useState("");
  const [touchMessage, setTouchMessage] = useState("");
  const [isTouchSubmitting, setIsTouchSubmitting] = useState(false);

  const handleGetInTouchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!touchName.trim() || !touchEmail.trim() || !touchMessage.trim()) return;

    setIsTouchSubmitting(true);
    setTimeout(() => {
      setIsTouchSubmitting(false);
      setTouchName("");
      setTouchEmail("");
      setTouchMessage("");
      showToast("Message transmitted to ExoQuest operatives successfully!");
    }, 600);
  };

  const showToast = useCallback((msg: string, duration = 3500) => {
    setToastMessage(msg);
    setToastVisible(true);
    const t = setTimeout(() => {
      setToastVisible(false);
    }, duration);
    return () => clearTimeout(t);
  }, []);

  const handleOpenContactModal = (type: "general" | "bug" | "competition" | "practices", defaultSubject = "") => {
    setContactType(type);
    if (defaultSubject) setContactSubject(defaultSubject);
    setSubmittedSuccessfully(false);
    setIsContactModalOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccessfully(true);
      showToast("Support ticket dispatched! Our operatives will respond shortly.");
      setTimeout(() => {
        setIsContactModalOpen(false);
        setContactName("");
        setContactEmail("");
        setContactSubject("");
        setContactMessage("");
        setSubmittedSuccessfully(false);
      }, 1500);
    }, 700);
  };

  return (
    <div className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] font-sans selection:bg-purple-500/20 selection:text-purple-300 overflow-x-hidden flex flex-col items-center">
      {/* Background Ghost Fibers */}
      <div className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <GhostFibers
          glowColor="#8b5cf6"
          layers={3}
          twist={1.2}
          threads={72}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          intro={true}
          mouseInteraction={true}
        />
      </div>

      {/* Global Site Header */}
      <SiteHeader currentRoute="support" />

      {/* Centered Main Layout */}
      <main className="support-main w-full min-h-screen relative z-10 pt-28 pb-20 flex flex-col items-center justify-start">
        <div className="support-container w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center">

          {/* ==================================================== */}
          {/* HERO SECTION                                         */}
          {/* ==================================================== */}
          <section className="support-hero-section w-full max-w-4xl mx-auto text-center flex flex-col items-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-mono font-medium mb-6 backdrop-blur-md mx-auto">
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12] text-center mx-auto">
              We&apos;re Here to <span className="accent-text">Help</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-4 text-center">
              Whether you&apos;re exploring cybersecurity challenges, participating in competitions, or sharing your research, we&apos;re here to make your ExoQuest experience smoother.
            </p>

            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed mb-8 text-center">
              Find the right resources, get answers to your questions, or connect with our support team.
            </p>
          </section>

          {/* ==================================================== */}
          {/* CATEGORIZED NESTED ACCORDION QUESTIONS SECTION       */}
          {/* ==================================================== */}
          <section id="faq-section" className="support-section-wrapper w-full max-w-4xl mx-auto flex flex-col items-center mb-24 scroll-mt-24">
            <div className="text-center mb-16 sm:mb-20 md:mb-24 flex flex-col items-center mx-auto faq-heading-wrapper">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight text-center">
                Frequently Asked <span className="accent-text">Questions</span>
              </h2>
            </div>

            {/* Nested Accordion Container */}
            <div className="accordion-wrapper w-full mx-auto" role="tablist" aria-label="Support Categories">
              {SUPPORT_CATEGORIES.map((category) => {
                const isCategoryExpanded = expandedCategories.has(category.id);
                return (
                  <div
                    key={category.id}
                    className={`accordion-category-item ${isCategoryExpanded ? "open" : ""}`}
                  >
                    {/* Category Header */}
                    <button
                      type="button"
                      id={`cat-btn-${category.id}`}
                      aria-expanded={isCategoryExpanded}
                      aria-controls={`cat-panel-${category.id}`}
                      onClick={() => toggleCategory(category.id)}
                      className="accordion-category-header"
                    >
                      <span>{category.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${isCategoryExpanded ? "rotate-180 text-white" : ""
                          }`}
                      />
                    </button>

                    {/* Questions inside Category */}
                    {isCategoryExpanded && (
                      <div
                        id={`cat-panel-${category.id}`}
                        role="region"
                        aria-labelledby={`cat-btn-${category.id}`}
                        className="accordion-questions-list"
                      >
                        {category.questions.map((q) => {
                          const isQuestionActive = activeQuestionId === q.id;
                          return (
                            <div key={q.id} className="accordion-question-item">
                              {/* Question Heading Button */}
                              <button
                                type="button"
                                id={`q-btn-${q.id}`}
                                aria-expanded={isQuestionActive}
                                aria-controls={`ans-panel-${q.id}`}
                                onClick={() => toggleQuestion(q.id)}
                                className={`accordion-question-btn ${isQuestionActive ? "active" : ""}`}
                              >
                                <span>{q.question}</span>
                                <ChevronDown
                                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isQuestionActive ? "rotate-180 text-slate-300" : "text-slate-500"
                                    }`}
                                />
                              </button>

                              {/* Answer Region */}
                              {isQuestionActive && (
                                <div
                                  id={`ans-panel-${q.id}`}
                                  role="region"
                                  aria-labelledby={`q-btn-${q.id}`}
                                  className="accordion-answer-box"
                                >
                                  <p>{q.answer}</p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ==================================================== */}
          {/* SECTION 2: DEDICATED SUPPORT CENTERS                 */}
          {/* ==================================================== */}
          <section id="dedicated-centers" className="support-section-wrapper w-full max-w-6xl mx-auto flex flex-col items-center mb-24">
            <div className="text-center mb-16 sm:mb-20 md:mb-24 flex flex-col items-center mx-auto centers-heading-wrapper">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight text-center">
                Dedicated <span className="accent-text">Support Centers</span>
              </h2>
            </div>

            <div className="support-grid-3 w-full grid grid-cols-1 md:grid-cols-3 gap-7 mx-auto">
              {/* Center 1: Practices Support */}
              <Tilt
                rotationFactor={8}
                isRevese
                style={{ transformOrigin: "center center" }}
                springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                className="h-full flex flex-col rounded-2xl"
              >
                <div className="support-card h-full w-full relative overflow-hidden">
                  <Spotlight
                    className="z-10 from-purple-400/20 via-purple-500/5 to-transparent blur-2xl pointer-events-none"
                    size={200}
                    springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                  />
                  <div className="support-card-inner relative z-20">
                    <div className="support-card-icon bg-purple-500/15 border border-purple-500/30 text-purple-400 shadow-lg shadow-purple-500/10">
                      <Flag className="w-5 h-5" />
                    </div>
                    <h3 className="support-card-title">
                      Practices Support
                    </h3>
                    <p className="support-card-desc">
                      Get help with challenges, labs, learning paths, and practice environments.
                    </p>
                  </div>
                  <a
                    href={links.practice}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="support-card-cta relative z-20 bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white"
                  >
                    <span>Visit Practices Support</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform hover:translate-x-1" />
                  </a>
                </div>
              </Tilt>

              {/* Center 2: Competitions Support */}
              <Tilt
                rotationFactor={8}
                isRevese
                style={{ transformOrigin: "center center" }}
                springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                className="h-full flex flex-col rounded-2xl"
              >
                <div className="support-card h-full w-full relative overflow-hidden">
                  <Spotlight
                    className="z-10 from-purple-400/20 via-purple-500/5 to-transparent blur-2xl pointer-events-none"
                    size={200}
                    springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                  />
                  <div className="support-card-inner relative z-20">
                    <div className="support-card-icon bg-purple-500/15 border border-purple-500/30 text-purple-400 shadow-lg shadow-purple-500/10">
                      <Swords className="w-5 h-5" />
                    </div>
                    <h3 className="support-card-title">
                      Competitions Support
                    </h3>
                    <p className="support-card-desc">
                      Find guidance on participating in, organizing, and managing CTF competitions.
                    </p>
                  </div>
                  <a
                    href={links.competitions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="support-card-cta relative z-20 bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white"
                  >
                    <span>Visit Competitions Support</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform hover:translate-x-1" />
                  </a>
                </div>
              </Tilt>

              {/* Center 3: Writeups Support */}
              <Tilt
                rotationFactor={8}
                isRevese
                style={{ transformOrigin: "center center" }}
                springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                className="h-full flex flex-col rounded-2xl"
              >
                <div className="support-card h-full w-full relative overflow-hidden">
                  <Spotlight
                    className="z-10 from-purple-400/20 via-purple-500/5 to-transparent blur-2xl pointer-events-none"
                    size={200}
                    springOptions={{ stiffness: 35, damping: 8, mass: 0.2 }}
                  />
                  <div className="support-card-inner relative z-20">
                    <div className="support-card-icon bg-purple-500/15 border border-purple-500/30 text-purple-400 shadow-lg shadow-purple-500/10">
                      <FileText className="w-5 h-5" />
                    </div>
                    <h3 className="support-card-title">
                      Writeups Support
                    </h3>
                    <p className="support-card-desc">
                      Get assistance with submitting, publishing, and managing cybersecurity writeups.
                    </p>
                  </div>
                  <a
                    href={links.writeups}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="support-card-cta relative z-20 bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white"
                  >
                    <span>Visit Writeups Support</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform hover:translate-x-1" />
                  </a>
                </div>
              </Tilt>
            </div>
          </section>

          {/* ==================================================== */}
          {/* SECTION 3: GET IN TOUCH (MOVED INTO SUPPORT PAGE)     */}
          {/* ==================================================== */}
          <section id="contact" className="contact-section w-full max-w-4xl mx-auto flex flex-col items-center mb-24 scroll-mt-24">
            <div className="text-center mb-16 sm:mb-20 md:mb-24 flex flex-col items-center mx-auto contact-heading-wrapper">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight text-center">
                Get In <span className="accent-text">Touch</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-2 text-center">

              </p>
            </div>

            <div className="contact-card w-full">
              <div className="card-blur"></div>
              <div className="contact-inner">
                <div className="contact-left">
                  <div className="contact-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="accent-icon">
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                    <span>contact@exoquest.dev</span>
                  </div>
                  <div className="contact-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="accent-icon">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>Chennai, India</span>
                  </div>
                  <div className="social-links">
                    <a
                      href="https://www.instagram.com/exo.quest/"
                      className="social-btn"
                      aria-label="Instagram"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>
                    <a
                      href="https://discord.com/invite/5SxnhdTUtr"
                      className="social-btn"
                      aria-label="Discord"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                    </a>
                  </div>
                </div>
                <form className="contact-form" onSubmit={handleGetInTouchSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      id="touch-name"
                      placeholder="Your Name"
                      className="form-input"
                      required
                      value={touchName}
                      onChange={(e) => setTouchName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      id="touch-email"
                      placeholder="Your Email"
                      className="form-input"
                      required
                      value={touchEmail}
                      onChange={(e) => setTouchEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      id="touch-message"
                      placeholder="Your Message (e.g. Hosting a CTF, Academic Licensing, Partnership)"
                      className="form-input form-textarea"
                      rows={4}
                      required
                      value={touchMessage}
                      onChange={(e) => setTouchMessage(e.target.value)}
                    ></textarea>
                  </div>
                  <button type="submit" className="submit-btn" id="submit-btn" disabled={isTouchSubmitting}>
                    <span>{isTouchSubmitting ? "Transmitting..." : "Send Message"}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* ==================================================== */}
      {/* INTERACTIVE CONTACT / ISSUE REPORT MODAL             */}
      {/* ==================================================== */}
      {isContactModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsContactModalOpen(false);
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0d0f17] p-6 sm:p-8 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 mx-auto">
            <button
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedSuccessfully ? (
              <div className="py-12 text-center animate-in fade-in duration-300">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Transmitted</h3>
                <p className="text-slate-300 text-sm">
                  Our operatives have received your ticket and will respond to <strong className="text-white">{contactEmail}</strong> shortly.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl border ${contactType === "bug" ? "bg-red-500/10 border-red-500/30 text-red-400" : "bg-purple-500/10 border-purple-500/30 text-purple-400"}`}>
                    {contactType === "bug" ? <Bug className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {contactType === "bug" ? "Report an Issue" : "Contact ExoQuest Support"}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      {contactType === "bug" ? "SYSTEM DIAGNOSTICS & BUG TRACKING" : "DIRECT DISPATCH TO OPERATIVES"}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="operator@exoquest.dev"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject / Inquiry Type
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={contactType === "bug" ? "e.g. Docker container port binding failed on web challenge" : "e.g. Competition inquiry or account question"}
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message / Issue Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder={contactType === "bug" ? "Describe steps to reproduce, expected result, and any error message..." : "How can our team assist you today?"}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-400 transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-all duration-150 disabled:opacity-50 cursor-pointer shadow-lg shadow-purple-600/30 active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <span>Transmitting...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Transmit Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* KNOWLEDGE BASE DOCUMENTATION MODAL                   */}
      {/* ==================================================== */}
      {isDocsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsDocsModalOpen(false);
          }}
        >
          <div className="relative w-full max-w-4xl max-h-[88vh] rounded-3xl border border-white/15 bg-[#0b0d13]/95 p-7 sm:p-10 shadow-2xl overflow-y-auto animate-in zoom-in-95 duration-200 mx-auto backdrop-blur-2xl">
            <button
              onClick={() => setIsDocsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Documentation"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-8 pb-5 border-b border-white/10">
              <div className="p-3.5 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-400 shadow-lg shadow-purple-500/10">
                <BookOpen className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Platform Documentation</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-mono mt-0.5">OFFICIAL EXOQUEST REFERENCE ARCHIVE</p>
              </div>
            </div>

            {/* Categorized Documentation Accordion */}
            <div className="space-y-4 font-sans" role="tablist" aria-label="Platform Documentation Topics">
              {PLATFORM_DOCUMENTATION.map((item) => {
                const isActive = activeDocId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${isActive
                      ? "border-purple-500/50 bg-purple-950/25 shadow-lg shadow-purple-950/40"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                      }`}
                  >
                    <button
                      type="button"
                      id={`doc-btn-${item.id}`}
                      aria-expanded={isActive}
                      aria-controls={`doc-panel-${item.id}`}
                      onClick={() => toggleDoc(item.id)}
                      className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-medium text-white transition-colors cursor-pointer gap-4"
                    >
                      <span className="text-base sm:text-lg font-bold">{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-purple-400 shrink-0 transition-transform duration-200 ${isActive ? "rotate-180 text-purple-300" : "text-slate-400"
                          }`}
                      />
                    </button>

                    {isActive && (
                      <div
                        id={`doc-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`doc-btn-${item.id}`}
                        className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-white/5 pt-4 animate-in fade-in duration-200"
                      >
                        <p>{item.content}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setIsDocsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer
        onNavigate={() => { }}
        onOpenModal={(modal) => setActiveModal(modal)}
        onShowToast={showToast}
      />

      {/* Legal Modals */}
      <LegalModals activeModal={activeModal} onClose={() => setActiveModal(null)} />

      {/* Toast Notification */}
      <div id="toast" className={toastVisible ? "show" : ""} aria-live="polite">
        {toastMessage}
      </div>
    </div>
  );
}
