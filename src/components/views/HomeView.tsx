"use client";

import React from "react";
import { FuzzyText } from "../effects/FuzzyText";
import { InteractiveTerminal } from "../sandbox/InteractiveTerminal";
import { NavRoute } from "../layout/SiteHeader";
import { useServiceLinks } from "@/config/links";
import { Reveal } from "@/components/ui/Reveal";
import { ProductsSection } from "@/components/home/ProductsSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { EventsStrip } from "@/components/home/EventsStrip";

interface HomeViewProps {
  isActive: boolean;
  onNavigate: (route: NavRoute, targetId?: string) => void;
  onShowToast?: (msg: string) => void;
}

const FUZZY = {
  fontSize: "clamp(2.4rem, 4.4vw, 3.8rem)",
  fontWeight: 800,
  fontFamily: "'Space Grotesk', -apple-system, sans-serif",
  enableHover: true,
  fuzzRange: 24,
  className: "fuzzy-text-canvas",
} as const;

export function HomeView({ onNavigate }: HomeViewProps) {
  const links = useServiceLinks();
  return (
    <div className="home-v2" id="view-home" data-view="home">
      {/* ======================================= */}
      {/*  HERO                                   */}
      {/* ======================================= */}
      <section id="home" className="hv-section hv-hero">
        <div className="hv-container hv-hero-grid">
          <div className="hv-hero-content">
            <Reveal>
              <h1 className="hv-hero-title" aria-label="Explore. Exploit. Conquer.">
                <span className="hero-fuzzy-word">
                  <FuzzyText {...FUZZY} color="#ffffff" baseIntensity={0.16} hoverIntensity={0.55}>
                    Explore.
                  </FuzzyText>
                </span>
                <span className="hero-fuzzy-word">
                  <FuzzyText {...FUZZY} color="#ffffff" baseIntensity={0.16} hoverIntensity={0.55}>
                    Exploit.
                  </FuzzyText>
                </span>
                <span className="hero-fuzzy-word">
                  <FuzzyText {...FUZZY} color="#A855F7" baseIntensity={0.18} hoverIntensity={0.6}>
                    Conquer.
                  </FuzzyText>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="hv-hero-desc">
                The modern cybersecurity <strong>Practice Platform</strong> and turnkey <strong>CTF-as-a-Service</strong>
                {" "}— empowering ethical hackers, universities, and enterprises with hands-on practice environments and scalable
                competition infrastructure.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="hv-cta-row">
                <a href={links.practice} className="hv-btn hv-btn-primary">
                  Start Practicing <span className="hv-arrow" aria-hidden="true">→</span>
                </a>
                <a href={links.competitions} className="hv-btn hv-btn-secondary">
                  Host a Competition
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="hv-stats">
                <div className="hv-stat">
                  <span className="hv-stat-num">100+</span>
                  <span className="hv-stat-label">Handcrafted Cyber Challenges</span>
                </div>
                <div className="hv-stat">
                  <span className="hv-stat-num hv-accent">15+</span>
                  <span className="hv-stat-label">Events &amp; Competitions Supported</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive terminal: unchanged component, same markup wrapper */}
          <Reveal delay={0.2} className="w-full">
            <div className="hero-sandbox-panel w-full" id="free-challenge">
              <InteractiveTerminal />
            </div>
          </Reveal>
        </div>
      </section>

      <ProductsSection onNavigate={onNavigate} />
      <SolutionsSection />
      <EventsStrip />

      {/* ======================================= */}
      {/*  ABOUT                                  */}
      {/* ======================================= */}
      <section id="about" className="hv-section" style={{ borderBottom: 0 }}>
        <div className="hv-container">
          <Reveal className="hv-head">
            <h2 className="hv-h2">
              About Our <span className="hv-accent">Organization</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="hv-badges">
              <span className="hv-badge">1 Year Experience</span>
              <span className="hv-badge">2+ Events Supported</span>
              <span className="hv-badge">6 Core Operatives</span>
            </div>
          </Reveal>

          <div className="hv-about-cards">
            <Reveal className="h-full">
              <div className="hv-panel h-full">
                <h3>Vision</h3>
                <ul>
                  <li>Our vision is to establish ExoQuest as the premier student-driven cybersecurity organization advancing ethical hacking, vulnerability research, and practical defense.</li>
                  <li>We aim to build an active international community where learning goes beyond classrooms into real-world adversary scenarios.</li>
                  <li>Every member gains the freedom to experiment with emerging technologies, exploit realistic vectors, and conquer new cyber frontiers.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal className="h-full" delay={0.1}>
              <div className="hv-panel h-full">
                <h3>Mission</h3>
                <ul>
                  <li><span><strong>IM1:</strong> Empower students and professionals with hands-on offensive security, reverse engineering, and cloud defense skills.</span></li>
                  <li><span><strong>IM2:</strong> Foster an inclusive, high-performance community that sparks collaborative problem-solving and open-source tooling.</span></li>
                  <li><span><strong>IM3:</strong> Provide universities and companies with production-grade CTF infrastructure that removes operational overhead.</span></li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
