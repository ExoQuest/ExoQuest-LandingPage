"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  ChevronDown,
  Mail,
  ShieldCheck,
  UserCheck,
  Building2,
  HelpCircle,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Trophy,
  Terminal,
  BookOpen,
  Send,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Flag,
  X,
} from "lucide-react";

import { SiteHeader, NavRoute } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { GhostFibers } from "@/components/effects/GhostFibers";
import { LegalModals, ModalType } from "@/components/legal/LegalModals";
import { useServiceLinks } from "@/config/links";

// ============================================================================
// DATA DEFINITIONS & TYPES
// ============================================================================

type FaqCategory =
  | "all"
  | "general"
  | "accounts"
  | "practices"
  | "competitions"
  | "writeups"
  | "security";

interface CategoryMeta {
  id: FaqCategory;
  label: string;
  shortLabel: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORIES: CategoryMeta[] = [
  { id: "all", label: "All Questions", shortLabel: "All", badge: "ALL", icon: HelpCircle },
  { id: "general", label: "General & Ecosystem", shortLabel: "General", badge: "PLATFORM", icon: Building2 },
  { id: "accounts", label: "Accounts & SSO", shortLabel: "Accounts", badge: "SSO", icon: UserCheck },
  { id: "practices", label: "Practices & Dynamic Labs", shortLabel: "Labs", badge: "LABS", icon: Flag },
  { id: "competitions", label: "Competitions & CTFs", shortLabel: "CTFs", badge: "CTF", icon: Trophy },
  { id: "writeups", label: "Writeups & Research", shortLabel: "Writeups", badge: "WRITEUPS", icon: BookOpen },
  { id: "security", label: "Security & Anti-Cheat", shortLabel: "Security", badge: "SEC", icon: ShieldCheck },
];

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "all">;
  categoryBadge: string;
  question: string;
  answer: string[];
}

const FAQS: FaqItem[] = [
  // General & Ecosystem
  {
    id: "gen-1",
    category: "general",
    categoryBadge: "PLATFORM",
    question: "What is ExoQuest?",
    answer: [
      "ExoQuest is an all-in-one cybersecurity practice platform and turnkey CTF-as-a-Service ecosystem.",
      "The ecosystem brings together on-demand isolated practice sandboxes, live attack-defense/jeopardy tournaments with dynamic scoring, an editorial community writeups archive, and a unified single sign-on profile system.",
    ],
  },
  {
    id: "gen-2",
    category: "general",
    categoryBadge: "PLATFORM",
    question: "How do I navigate between different ExoQuest applications?",
    answer: [
      "ExoQuest operates as a connected multi-service ecosystem under one unified identity:",
      "• Practices (practices.exoquest.dev): Hands-on training sandboxes, guided vulnerabilities, flags, and XP levels.",
      "• Competitions (competitions.exoquest.dev): Tournament hosting, team lobbies, real-time scoreboards, and tiebreakers.",
      "• Writeups (writeups.exoquest.dev): Markdown analysis, curated solve methodologies, and researcher insights.",
      "• Accounts (accounts.exoquest.dev): Profile management, authentication security, and cross-platform credentials.",
    ],
  },
  {
    id: "gen-3",
    category: "general",
    categoryBadge: "PLATFORM",
    question: "Which web browsers and operating systems are officially supported?",
    answer: [
      "ExoQuest is tested and optimized for all modern desktop and mobile browsers, including Google Chrome, Mozilla Firefox, Microsoft Edge, Brave, and Apple Safari.",
      "We recommend enabling hardware acceleration in your browser for the smoothest WebGL rendering in our interactive interfaces.",
    ],
  },

  // Accounts & SSO
  {
    id: "acc-1",
    category: "accounts",
    categoryBadge: "SSO",
    question: "How does my ExoQuest Account work across apps?",
    answer: [
      "One ExoQuest account signs you into all platform surfaces automatically via shared authentication tokens.",
      "Your handle, avatar, global XP rank, first-blood badges, and tournament participation histories stay synchronized across all four portals in real-time.",
    ],
  },
  {
    id: "acc-2",
    category: "accounts",
    categoryBadge: "SSO",
    question: "How do I reset my password or recover account access?",
    answer: [
      "Navigate to the Accounts portal at accounts.exoquest.dev/forgot-password and enter your registered email address.",
      "You will receive a time-limited verification reset link. If you originally registered using a third-party OAuth provider (such as GitHub or Google), continue signing in with that respective OAuth account.",
    ],
  },
  {
    id: "acc-3",
    category: "accounts",
    categoryBadge: "SSO",
    question: "Can I update my username, avatar, or security credentials?",
    answer: [
      "Yes. Visit your ExoQuest Accounts profile (accounts.exoquest.dev/profile) to update your handle, bio, region, and security settings.",
      "Handle updates propagate across active platform scoreboards and past published writeups immediately.",
    ],
  },

  // Practices & Dynamic Labs
  {
    id: "prac-1",
    category: "practices",
    categoryBadge: "LABS",
    question: "How do dynamic challenge instances and container lifecycles work?",
    answer: [
      "Challenges marked with dynamic container tags spawn an isolated, ephemeral Docker container mapped to dedicated private ports.",
      "Each container runs on an active lease timer (typically 15 to 30 minutes). You can renew, reboot, or stop the container anytime directly from the challenge interface modal.",
    ],
  },
  {
    id: "prac-2",
    category: "practices",
    categoryBadge: "LABS",
    question: "What is the standard flag format for ExoQuest challenges?",
    answer: [
      "All official challenges use the canonical flag format EXOQ{...} unless explicitly stated otherwise in the challenge briefing.",
      "Flags are strictly case-sensitive and must be submitted with the exact prefix and curly brackets without trailing whitespaces or line breaks.",
    ],
  },
  {
    id: "prac-3",
    category: "practices",
    categoryBadge: "LABS",
    question: "My challenge container isn't reachable or timed out. What should I do?",
    answer: [
      "If an instance becomes unresponsive or expires, click 'Reset / Renew' in the challenge modal to allocate a fresh port, or click 'Stop' and re-launch.",
      "If the container fails to start repeatedly, submit an inquiry through the contact form below with the challenge title and error trace so our DevOps operatives can inspect the node.",
    ],
  },
  {
    id: "prac-4",
    category: "practices",
    categoryBadge: "LABS",
    question: "What challenge categories are available on the Practice platform?",
    answer: [
      "The Practice platform hosts handcrafted cybersecurity challenges spanning 7 core categories: Web Exploitation, Binary Exploitation (Pwn), Cryptography, Reverse Engineering, Digital Forensics, Cloud Security, and Open Source Intelligence (OSINT).",
    ],
  },

  // Competitions & CTFs
  {
    id: "ctf-1",
    category: "competitions",
    categoryBadge: "CTF",
    question: "How can our university, club, or company host a CTF on ExoQuest?",
    answer: [
      "ExoQuest provides turnkey CTF-as-a-Service with auto-scaling container infrastructure, real-time dynamic scoreboards, jeopardy/attack-defense formats, and anti-cheat monitoring.",
      "Reach out through the contact form below or email support@exoquest.dev with your organization name, expected participant count, and planned timeline to request organizer credentials.",
    ],
  },
  {
    id: "ctf-2",
    category: "competitions",
    categoryBadge: "CTF",
    question: "How do team registrations and invitations work for competitions?",
    answer: [
      "Team captains register a team under the Competition portal and share a unique invite link or join code with teammates.",
      "Each team member authenticates with their ExoQuest account to verify eligibility and synchronize solve points to the team scoreboard.",
    ],
  },
  {
    id: "ctf-3",
    category: "competitions",
    categoryBadge: "CTF",
    question: "How does dynamic decay scoring work during live competitions?",
    answer: [
      "Competitions support dynamic decay scoring where challenge point values scale down automatically as more teams solve them, rewarding difficult problems and early first-bloods.",
      "First-blood solves award permanent bonus XP and trigger real-time solve announcements on the competition telemetry feed.",
    ],
  },

  // Writeups & Research
  {
    id: "wri-1",
    category: "writeups",
    categoryBadge: "WRITEUPS",
    question: "What are the rules and guidelines for submitting challenge writeups?",
    answer: [
      "Writeups must be original, clearly explain the vulnerability analysis and exploit mechanics, and provide tangible educational value.",
      "Writeups for active, running competitions are strictly embargoed until the tournament concludes, while Practice platform writeups can be submitted anytime.",
    ],
  },
  {
    id: "wri-2",
    category: "writeups",
    categoryBadge: "WRITEUPS",
    question: "How are submitted writeups reviewed and published?",
    answer: [
      "Once submitted, our challenge curation team reviews the methodology for clarity and accuracy. Approved writeups are published to writeups.exoquest.dev and award bonus platform XP to the author.",
    ],
  },

  // Security & Anti-Cheat
  {
    id: "sec-1",
    category: "security",
    categoryBadge: "SEC",
    question: "How do I report a security vulnerability on ExoQuest?",
    answer: [
      "Please report platform vulnerabilities responsibly to support@exoquest.dev or via our support form with reproduction steps and logs.",
      "Do not test or exploit vulnerabilities against live production user accounts, shared infrastructure, or sibling tenants outside your allocated ephemeral sandbox.",
    ],
  },
  {
    id: "sec-2",
    category: "security",
    categoryBadge: "SEC",
    question: "What anti-cheat mechanisms are enforced during live events?",
    answer: [
      "ExoQuest monitors concurrent session origins, container anomaly logs, flag sharing signatures, and rapid automated brute-force attempts.",
      "Flag sharing, proxy collusion, or unauthorized platform tampering results in immediate disqualification and account revocation.",
    ],
  },
  {
    id: "sec-3",
    category: "security",
    categoryBadge: "SEC",
    question: "How do I request account deletion or data export under privacy regulations?",
    answer: [
      "You can manage your privacy preferences and data exports directly from your Accounts portal or email support@exoquest.dev from your registered email address.",
    ],
  },
];

const DISPATCH_CHECKLIST = [
  "Your ExoQuest username and registered email",
  "Target platform (Practices, Competitions, Writeups, or Accounts)",
  "Exact challenge title or error log trace",
  "Browser / OS environment and approximate timestamp",
];

// ============================================================================
// MAIN SUPPORT & FAQ PAGE COMPONENT
// ============================================================================

export default function LandingSupportPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "gen-1": true,
    "acc-1": true,
    "prac-1": true,
  });

  // Modal, Toast & Dispatch Form State
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formTopic, setFormTopic] = useState("general");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cross-service environment links
  const serviceLinks = useServiceLinks();
  const isProd = process.env.NODE_ENV === "production";
  const accountsUrl = (
    process.env.NEXT_PUBLIC_ACCOUNTS_URL ||
    (isProd ? "https://accounts.exoquest.dev" : "http://localhost:3004")
  ).replace(/\/$/, "");

  // Toast feedback helper
  const showToast = useCallback((msg: string, duration = 3500) => {
    setToastMessage(msg);
    setToastVisible(true);
    const t = setTimeout(() => {
      setToastVisible(false);
    }, duration);
    return () => clearTimeout(t);
  }, []);

  // Header and Footer navigation handler
  const handleNavigate = useCallback((route: NavRoute, targetId?: string) => {
    if (route === "support") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (route === "contact") {
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = "contact";
      }
      return;
    }
    // Return to main page sections
    window.location.href = targetId ? `/#${targetId}` : `/#${route}`;
  }, []);

  // Check URL hash on initial load (e.g. /support#contact)
  useEffect(() => {
    const handleHash = () => {
      if (typeof window === "undefined") return;
      const hash = window.location.hash.replace("#", "");
      if (hash === "contact" || hash === "faq-section") {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 80);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Keyboard shortcut: Esc to clear search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && search) {
        setSearch("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [search]);

  // Filtered FAQ Items
  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.some((line) => line.toLowerCase().includes(q)) ||
        item.categoryBadge.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    filteredFaqs.forEach((f) => {
      allOpen[f.id] = true;
    });
    setOpenIds(allOpen);
  };

  const collapseAll = () => {
    setOpenIds({});
  };

  // Support dispatch submission handler
  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormName("");
      setFormEmail("");
      setFormMessage("");
      showToast("Support inquiry submitted to ExoQuest operatives successfully!");
    }, 800);
  };

  return (
    <>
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

      {/* Premade Site Header */}
      <SiteHeader currentRoute="support" onNavigate={handleNavigate} />

      <main className="min-h-screen text-[var(--text)] font-sans selection:bg-[var(--accent)]/30 selection:text-white pt-24 pb-20">
        {/* ================================================================= */}
        {/* 1. HERO SECTION & TERMINAL SEARCH                                */}
        {/* ================================================================= */}
        <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-14 text-center">
          <h1 className="section-title text-center text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight !mb-0">
            Support &amp; <span className="accent-text">Knowledge Hub</span>
          </h1>

          <p className="section-subtitle max-w-2xl mx-auto text-center text-sm sm:text-base leading-relaxed !mt-5 sm:!mt-6 !mb-8">
            Clear operational guidance, dynamic container troubleshooting, tournament coordination, and direct support for ethical hackers and academic partners.
          </p>

          {/* High-craft Search Bar */}
          <div className="mx-auto w-full max-w-2xl">
            <div className="relative flex items-center rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.75)] backdrop-blur-md shadow-2xl focus-within:border-[var(--accent)] transition-all">
              <div className="pl-4 pr-2 text-[var(--accent)] shrink-0 flex items-center">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search accounts, dynamic labs, flag format, CTF hosting, or SSO..."
                className="w-full bg-transparent py-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="mr-3 rounded-full p-1 text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Quick stats counter */}
            <div className="mt-3 flex items-center justify-end px-2 text-xs font-mono text-[var(--text-muted)]">
              <a
                href="#contact"
                className="hover:text-[var(--accent)] transition-colors underline underline-offset-4"
              >
                Need human assistance? Contact us ↓
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. FAQ KNOWLEDGE BASE SECTION                                    */}
        {/* ================================================================= */}
        <section id="faq-section" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[var(--border)] pb-6 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                Knowledge Base
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Frequently Asked <span className="accent-text">Questions</span>
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                Answers to common platform operations, tournament setups, and account queries.
              </p>
            </div>

            {/* Expand / Collapse all controls */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg border border-[var(--border)] bg-[hsla(265,25%,11%,0.6)] px-3 py-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-white hover:border-[var(--border-hover)] transition"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg border border-[var(--border)] bg-[hsla(265,25%,11%,0.6)] px-3 py-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-white hover:border-[var(--border-hover)] transition"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Category Filter Navigation Sidebar */}
            <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-28">
              <div className="px-1 pb-2 text-xs font-mono text-[var(--text-muted)] flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>FILTER BY CATEGORY</span>
              </div>

              <div className="space-y-1.5">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = activeCategory === cat.id;
                  const count =
                    cat.id === "all"
                      ? FAQS.length
                      : FAQS.filter((f) => f.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/40 shadow-sm"
                          : "text-[var(--text-muted)] hover:bg-[hsla(265,25%,14%,0.5)] hover:text-white border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 ${active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}`} />
                        <span>{cat.label}</span>
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full border border-[var(--border)] bg-[hsla(265,25%,11%,0.4)]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Reset filter tip if search active */}
              {(search || activeCategory !== "all") && (
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("all");
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] py-2 text-xs font-mono text-[var(--text-muted)] hover:text-white hover:border-[var(--accent)] transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset all filters
                  </button>
                </div>
              )}
            </div>

            {/* FAQ Accordion List */}
            <div className="lg:col-span-8 space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.5)] p-8 text-center backdrop-blur-md">
                  <AlertCircle className="mx-auto h-8 w-8 text-[var(--accent)] mb-3" />
                  <p className="text-base font-semibold text-white">No results found for &ldquo;{search}&rdquo;</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                    We couldn&apos;t find an exact match in knowledge FAQs. Try clearing your search or explore these recommended questions:
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("all");
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface2)] px-3.5 py-1.5 text-xs font-mono text-white hover:border-[var(--accent)] transition"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset Search
                  </button>

                  {/* Recommended Questions Section */}
                  <div className="mt-8 text-left border-t border-[var(--border)] pt-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-3 flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5" />
                      Recommended FAQs
                    </p>
                    <div className="space-y-2">
                      {FAQS.slice(0, 3).map((rec) => (
                        <div
                          key={`rec-${rec.id}`}
                          onClick={() => {
                            setSearch("");
                            setActiveCategory("all");
                            setOpenIds((prev) => ({ ...prev, [rec.id]: true }));
                          }}
                          className="p-3 rounded-xl border border-[var(--border)] bg-[hsla(265,25%,14%,0.4)] hover:border-[var(--border-hover)] cursor-pointer transition text-xs flex items-center justify-between"
                        >
                          <span className="font-medium text-white">{rec.question}</span>
                          <span className="text-[10px] font-mono text-[var(--accent)] ml-2">View Answer →</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                filteredFaqs.map((item) => {
                  const isOpen = !!openIds[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border transition-all duration-200 backdrop-blur-md ${
                        isOpen
                          ? "border-[var(--border-hover)] bg-[hsla(265,25%,14%,0.6)]"
                          : "border-[var(--border)] bg-[hsla(265,25%,11%,0.4)] hover:border-[var(--border-hover)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="rounded border border-[var(--border)] bg-[var(--surface2)] px-2 py-0.5 text-[10px] font-mono font-semibold tracking-wider text-[var(--accent)]">
                            {item.categoryBadge}
                          </span>
                          <span className="text-sm sm:text-base font-medium text-white leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[var(--accent)]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[var(--text-muted)] space-y-2.5 border-t border-[var(--border)]/40 leading-relaxed font-sans">
                          {item.answer.map((line, idx) => (
                            <p key={idx}>
                              {line.includes("EXOQ{...}") ? (
                                <>
                                  {line.split("EXOQ{...}")[0]}
                                  <code className="rounded border border-[var(--border)] bg-[var(--surface2)] px-1.5 py-0.5 font-mono text-[var(--accent)] text-xs">
                                    EXOQ&#123;...&#125;
                                  </code>
                                  {line.split("EXOQ{...}")[1]}
                                </>
                              ) : (
                                line
                              )}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. PRODUCT SUPPORT DIRECTORY (4-PILLAR ECOSYSTEM GATEWAYS)       */}
        {/* ================================================================= */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[var(--border)] pb-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                Ecosystem Gateways
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                Product Help Centers
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Practices Gateway */}
            <a
              href={`${serviceLinks.practice}/support`}
              className="group rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.5)] backdrop-blur-md p-5 hover:border-[var(--accent)] hover:bg-[hsla(265,25%,14%,0.8)] transition-all duration-300 scale-btn flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-[var(--surface2)] text-[var(--accent)] border border-[var(--border)]">
                    <Flag className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-[var(--accent)] transition">
                  Practice Platform
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Docker resets, private challenge ports, hints, flag verification, and difficulty benchmarks.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]/60 flex items-center justify-between text-xs text-[var(--text-muted)] group-hover:text-white font-mono">
                <span>Practices Support</span>
                <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>

            {/* 2. Competitions Gateway */}
            <a
              href={`${serviceLinks.competitions}/support`}
              className="group rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.5)] backdrop-blur-md p-5 hover:border-[var(--accent)] hover:bg-[hsla(265,25%,14%,0.8)] transition-all duration-300 scale-btn flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-[var(--surface2)] text-[var(--accent)] border border-[var(--border)]">
                    <Trophy className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-[var(--accent)] transition">
                  CTF Competitions
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Tournament setup, team invite codes, decay scoring, real-time scoreboards, and tiebreakers.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]/60 flex items-center justify-between text-xs text-[var(--text-muted)] group-hover:text-white font-mono">
                <span>Tournament Support</span>
                <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>

            {/* 3. Writeups Gateway */}
            <a
              href={`${serviceLinks.writeups}/support`}
              className="group rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.5)] backdrop-blur-md p-5 hover:border-[var(--accent)] hover:bg-[hsla(265,25%,14%,0.8)] transition-all duration-300 scale-btn flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-[var(--surface2)] text-[var(--accent)] border border-[var(--border)]">
                    <BookOpen className="h-5 w-5" />
                  </div>
               
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-[var(--accent)] transition">
                  Writeup Archive
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Markdown publishing rules, spoiler embargoes, curation timelines, and researcher rewards.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]/60 flex items-center justify-between text-xs text-[var(--text-muted)] group-hover:text-white font-mono">
                <span>Writeups Hub</span>
                <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>

            {/* 4. Accounts & SSO Gateway */}
            <a
              href={`${accountsUrl}/support`}
              className="group rounded-xl border border-[var(--border)] bg-[hsla(265,25%,11%,0.5)] backdrop-blur-md p-5 hover:border-[var(--accent)] hover:bg-[hsla(265,25%,14%,0.8)] transition-all duration-300 scale-btn flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-[var(--surface2)] text-[var(--accent)] border border-[var(--border)]">
                    <UserCheck className="h-5 w-5" />
                  </div>
          
                </div>
                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-[var(--accent)] transition">
                  Accounts &amp; Identity
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  SSO tokens, password recovery, session revocation, handle synchronization, and privacy exports.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]/60 flex items-center justify-between text-xs text-[var(--text-muted)] group-hover:text-white font-mono">
                <span>Accounts Dashboard</span>
                <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>
            </a>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. CANONICAL SUPPORT DISPATCH / CONTACT SECTION (#contact)       */}
        {/* ================================================================= */}
        <section id="contact" className="contact-section pt-10">
          <h2 className="section-title text-center">
            Contact <span className="accent-text">Us</span>
          </h2>
          <p className="section-subtitle text-center">
            Encountered an anomaly, need custom CTF hosting, or require immediate account assistance? Submit an inquiry directly to our operations team.
          </p>

          <div className="contact-card mt-6">
            <div className="card-blur" />
            <div className="contact-inner">
              {/* Left Column: Direct Inquiries & Checklist */}
              <div className="contact-left">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Direct Communications</h3>
                  <p className="text-xs text-[var(--text-muted)] mb-6">
                    Our engineering and operations team monitors inbound inquiries around the clock.
                  </p>

                  <div className="space-y-4">
                    <div className="contact-item">
                      <Mail className="h-5 w-5 accent-icon" />
                      <a
                        href="mailto:support@exoquest.dev"
                        className="text-sm hover:text-[var(--accent)] transition-colors"
                      >
                        support@exoquest.dev
                      </a>
                    </div>
                    <div className="contact-item">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="accent-icon"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span className="text-sm">HQ: Chennai, India</span>
                    </div>
                  </div>
                </div>

                {/* Submission Guidance Checklist */}
                <div className="mt-8 pt-6 border-t border-[var(--border)]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-3">
                    Incident Checklist
                  </h4>
                  <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                    {DISPATCH_CHECKLIST.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="social-links mt-8">
                  <a
                    href="https://discord.com/invite/5SxnhdTUtr"
                    className="social-btn"
                    aria-label="Discord"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/exo.quest/home/"
                    className="social-btn"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/exo.quest/"
                    className="social-btn"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Dispatch Form */}
              <form className="contact-form" onSubmit={handleDispatchSubmit}>
                <div className="form-group">
                  <label htmlFor="dispatch-name" className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Your Name or Handle
                  </label>
                  <input
                    type="text"
                    id="dispatch-name"
                    placeholder="e.g. Alex Hunter"
                    className="form-input"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dispatch-email" className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Registered Email Address
                  </label>
                  <input
                    type="email"
                    id="dispatch-email"
                    placeholder="operator@domain.com"
                    className="form-input"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dispatch-topic" className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Inquiry Topic
                  </label>
                  <select
                    id="dispatch-topic"
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="form-input cursor-pointer"
                  >
                    <option value="general" className="bg-[var(--surface)] text-white">General Platform Support</option>
                    <option value="accounts" className="bg-[var(--surface)] text-white">Accounts &amp; SSO Login</option>
                    <option value="practices" className="bg-[var(--surface)] text-white">Practices &amp; Dynamic Labs</option>
                    <option value="competitions" className="bg-[var(--surface)] text-white">CTF Tournament Hosting</option>
                    <option value="security" className="bg-[var(--surface)] text-white">Security / Vulnerability Report</option>
                    <option value="partnerships" className="bg-[var(--surface)] text-white">University / Enterprise Partnership</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="dispatch-message" className="text-xs font-mono text-[var(--text-muted)] mb-1">
                    Incident Description or Message
                  </label>
                  <textarea
                    id="dispatch-message"
                    placeholder="Detail the issue, include challenge names, steps to reproduce, or tournament parameters..."
                    className="form-input form-textarea"
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="submit-btn scale-btn disabled:opacity-60 after:!hidden [&:after]:!hidden [&:after]:!content-none overflow-hidden !bg-[var(--accent)] !bg-none hover:!bg-[var(--accent)]/90"
                >
                  <motion.span
                    animate={
                      isSubmitting
                        ? {
                            x: [0, -4, 45],
                            y: [0, 3, -45],
                            rotate: [0, -15, 45],
                            opacity: [1, 1, 0],
                            scale: [1, 1.1, 0.4],
                          }
                        : { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
                    }
                    transition={{
                      duration: 0.65,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    className="inline-flex items-center justify-center shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </motion.span>
                  <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Premade Mirrored Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenModal={(modal) => setActiveModal(modal)}
        onShowToast={showToast}
      />

      {/* Legal Modals Triggered from Premade Footer */}
      <LegalModals activeModal={activeModal} onClose={() => setActiveModal(null)} />

      {/* Toast Notification Container */}
      <div id="toast" className={toastVisible ? "show" : ""} aria-live="polite">
        {toastMessage}
      </div>
    </>
  );
}
