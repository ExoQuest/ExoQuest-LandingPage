"use client";

import React, { useMemo, useState } from "react";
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
  ArrowLeft,
  Trophy,
  Terminal,
  BookOpen,
} from "lucide-react";

type FaqCategory = "All" | "General" | "Accounts & SSO" | "Organizations" | "Billing & Security";

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "All">;
  question: string;
  answer: string[];
}

const FAQS: FaqItem[] = [
  {
    id: "gen-1",
    category: "General",
    question: "What is ExoQuest?",
    answer: [
      "ExoQuest is an all-in-one cybersecurity and CTF learning ecosystem featuring on-demand Practice Labs, live CTF Competitions, community Writeups, and unified Account profiles.",
    ],
  },
  {
    id: "gen-2",
    category: "General",
    question: "Where should I go for specific product help?",
    answer: [
      "Each ExoQuest product has its own dedicated Help Center:",
      "• Competitions Support: team setup, live CTF rules, scoring, and organizer tools.",
      "• Practices Support: challenge instances, flags, hints, XP, and lab troubleshooting.",
      "• Writeups Support: Markdown publishing, spoiler rules, and content moderation.",
    ],
  },
  {
    id: "acc-1",
    category: "Accounts & SSO",
    question: "How does my ExoQuest Account work across apps?",
    answer: [
      "One ExoQuest account signs you into Landing, Practices, Competitions, Writeups, and Accounts automatically via shared authentication.",
    ],
  },
  {
    id: "acc-2",
    category: "Accounts & SSO",
    question: "I can't sign in or didn't receive my verification email. What should I do?",
    answer: [
      "Check your spam/junk folder for emails from ExoQuest, confirm you entered the right email address, or use the password reset / resend verification flow on the Accounts portal.",
    ],
  },
  {
    id: "acc-3",
    category: "Accounts & SSO",
    question: "How do I update my username, avatar, or security settings?",
    answer: [
      "Visit your ExoQuest Accounts dashboard to edit your profile details, update your password, or manage connected sessions.",
    ],
  },
  {
    id: "org-1",
    category: "Organizations",
    question: "Can universities, clubs, or companies partner with ExoQuest?",
    answer: [
      "Yes. ExoQuest supports academic cohorts, cybersecurity clubs, and enterprise training teams with private competitions, custom labs, and dedicated organizer dashboards.",
    ],
  },
  {
    id: "org-2",
    category: "Organizations",
    question: "How do we request a demo or custom event setup?",
    answer: [
      "Reach out through our Contact page or email support@exoquest.dev with your organization name, expected participant count, and timeline.",
    ],
  },
  {
    id: "sec-1",
    category: "Billing & Security",
    question: "How do I report a security vulnerability on ExoQuest?",
    answer: [
      "Please report any platform security issues responsibly to support@exoquest.dev with reproduction steps. Do not test or exploit vulnerabilities against live production user data.",
    ],
  },
  {
    id: "sec-2",
    category: "Billing & Security",
    question: "How do I request account deletion or data export?",
    answer: [
      "You can manage account preferences from the Accounts portal or email support@exoquest.dev from your registered email address.",
    ],
  },
];

const CHECKLIST = [
  "Your ExoQuest username and registered email",
  "Which ExoQuest app you were using (Accounts, Practices, Competitions, Writeups)",
  "Exact error message or screenshot",
  "Browser / OS details and approximate timestamp",
];

const CATEGORY_META: { id: FaqCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "All", label: "All Questions", icon: HelpCircle },
  { id: "General", label: "General Platform", icon: ShieldCheck },
  { id: "Accounts & SSO", label: "Accounts & Sign-In", icon: UserCheck },
  { id: "Organizations", label: "Colleges & Teams", icon: Building2 },
  { id: "Billing & Security", label: "Security & Privacy", icon: ShieldCheck },
];

export default function LandingSupportPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("All");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ "gen-1": true, "acc-1": true });

  const isProd = process.env.NODE_ENV === "production";
  const practicesUrl = (
    process.env.NEXT_PUBLIC_PRACTICES_URL ||
    (isProd ? "https://practices.exoquest.dev" : "http://localhost:3001")
  ).replace(/\/$/, "");
  const competitionsUrl = (
    process.env.NEXT_PUBLIC_COMPETITIONS_URL ||
    (isProd ? "https://competitions.exoquest.dev" : "http://localhost:3002")
  ).replace(/\/$/, "");
  const writeupsUrl = (
    process.env.NEXT_PUBLIC_WRITEUPS_URL ||
    (isProd ? "https://writeups.exoquest.dev" : "http://localhost:3003")
  ).replace(/\/$/, "");
  const accountsUrl = (
    process.env.NEXT_PUBLIC_ACCOUNTS_URL ||
    (isProd ? "https://accounts.exoquest.dev" : "http://localhost:3004")
  ).replace(/\/$/, "");

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = activeCategory === "All" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.some((line) => line.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeCategory]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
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
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
              How Can We Help?
            </h1>
            <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-gray-400">
              Shared support for your ExoQuest account, platform sign-in, partnerships, and quick routing to product-specific help centers.
            </p>

            {/* Search */}
            <div className="mt-8 mx-auto max-w-2xl">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-purple-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search accounts, SSO, billing, colleges, or platform support..."
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] pl-12 pr-24 py-3.5 text-sm text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-3 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-gray-300 hover:bg-white/20 transition"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Product Support Directory */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 border-b border-white/10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-white">Product Help Centers</h2>
            <p className="mt-1 text-sm text-gray-400">
              Need help with a specific ExoQuest experience? Jump directly to its dedicated support center.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={`${competitionsUrl}/support`}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-500/40 hover:bg-cyan-500/[0.04] transition-all"
            >
              <div className="flex items-center justify-between">
                <Trophy className="h-5 w-5 text-cyan-400" />
                <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-cyan-300 transition" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white group-hover:text-cyan-300 transition">
                Competitions Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                Teams, live CTF rules, dynamic scoring, tiebreakers, and organizer hosting.
              </p>
            </a>

            <a
              href={`${practicesUrl}/support`}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-purple-500/40 hover:bg-purple-500/[0.04] transition-all"
            >
              <div className="flex items-center justify-between">
                <Terminal className="h-5 w-5 text-purple-400" />
                <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-purple-300 transition" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white group-hover:text-purple-300 transition">
                Practices Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                Lab instances, Docker resets, flag formats, hints, XP, and difficulty guides.
              </p>
            </a>

            <a
              href={`${writeupsUrl}/support`}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-emerald-500/40 hover:bg-emerald-500/[0.04] transition-all"
            >
              <div className="flex items-center justify-between">
                <BookOpen className="h-5 w-5 text-emerald-400" />
                <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-emerald-300 transition" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white group-hover:text-emerald-300 transition">
                Writeups Support
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                Markdown formatting, publishing rules, spoiler windows, and content moderation.
              </p>
            </a>
          </div>
        </section>

        {/* Bundui FAQ1 Layout */}
        <section id="faq-section" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                  FAQ
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Common questions about ExoQuest accounts, SSO login, partnerships, and privacy.
                </p>
              </div>

              <div className="space-y-1.5">
                {CATEGORY_META.map((cat) => {
                  const Icon = cat.icon;
                  const active = activeCategory === cat.id;
                  const count =
                    cat.id === "All"
                      ? FAQS.length
                      : FAQS.filter((f) => f.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                          : "text-gray-400 hover:bg-white/[0.04] hover:text-white border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        {cat.label}
                      </span>
                      <span className="text-xs opacity-70">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
                  <AlertCircle className="mx-auto h-8 w-8 text-purple-400 mb-3" />
                  <p className="text-sm font-medium text-white">No matching questions found</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Try clearing your search or selecting &ldquo;All Questions&rdquo;.
                  </p>
                </div>
              ) : (
                filteredFaqs.map((item) => {
                  const isOpen = !!openIds[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? "border-purple-500/40 bg-purple-500/[0.05]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-purple-300 border border-purple-500/20">
                            {item.category}
                          </span>
                          <span className="text-sm sm:text-base font-medium text-white">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-purple-400" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-gray-300 space-y-2 border-t border-white/5">
                          {item.answer.map((line, idx) => (
                            <p key={idx} className="leading-relaxed">
                              {line}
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

        {/* Still Need Help + Checklist */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-600/15 via-indigo-600/10 to-transparent p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Still Need Help?</h3>
                <p className="mt-2 text-sm text-gray-300">
                  Have an account issue, partnership inquiry, or security report? Reach our team directly.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:support@exoquest.dev?subject=ExoQuest%20Platform%20Support"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-800 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition"
                >
                  <Mail className="h-4 w-4" />
                  Email support@exoquest.dev
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-gray-200 hover:bg-white/[0.08] transition"
                >
                  Open Contact Form
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-8">
              <h3 className="text-lg font-semibold text-white">
                What to Include in a Support Request
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Include these details so we can help faster:
              </p>
              <ul className="mt-5 space-y-3">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-400 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/40 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <span>ExoQuest Platform &amp; Accounts Support</span>
          <span>Supported by ExploitX</span>
        </div>
      </footer>
    </div>
  );
}
