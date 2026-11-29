"use client";

import React, { useCallback, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { AddonsModal } from "@/components/home/AddonsModal";
import { ScoreboardDemo } from "@/components/home/ScoreboardDemo";
import { useServiceLinks } from "@/config/links";
import type { NavRoute } from "@/components/layout/SiteHeader";

interface ProductsSectionProps {
  onNavigate: (route: NavRoute, targetId?: string) => void;
}

export function ProductsSection({ onNavigate }: ProductsSectionProps) {
  const links = useServiceLinks();
  const [addonsOpen, setAddonsOpen] = useState(false);
  const closeAddons = useCallback(() => setAddonsOpen(false), []);

  return (
    <section id="products" className="hv-section">
      <div className="hv-container">
        <Reveal className="hv-head">
          <h2 className="hv-h2">
            Built for Hackers. <span className="hv-accent">Engineered for Scale.</span>
          </h2>
          <p className="hv-lede">
            Three specialized cybersecurity pillars powering hands-on skill practice, turnkey tournament orchestration,
            and comprehensive challenge writeups for ethical hackers worldwide.
          </p>
        </Reveal>

        <div className="hv-products">
          <Reveal className="h-full" delay={0}>
            <article className="hv-card" id="products-practice">
              <span className="hv-card-tag">Practice Platform</span>
              <h3 className="hv-card-title">Hands-On Vulnerability Mastery</h3>
              <p className="hv-card-desc">
                A platform where users can practice cybersecurity through CTF challenges, compete in contests, solve real-world security problems, and improve their skills through hands-on learning.
              </p>
              <ul className="hv-features">
                <li><span><strong>7+ Challenge Categories:</strong> Web, Reverse Engineering, Pwn, Cryptography, Digital Forensics, Cloud, and OSINT.</span></li>
                <li><span><strong>On-Demand Sandboxes:</strong> Practice real-world security scenarios with guided hints, hands-on tasks, and practical learning.</span></li>
                <li><span><strong>Track Your Progress:</strong> Earn points, improve your skills, climb rankings, and track your journey through cybersecurity.</span></li>
              </ul>
              <div className="hv-card-foot">
                <a className="hv-card-link" href={links.practice}>
                  Practice <span className="hv-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full" delay={0.1}>
            <article className="hv-card is-comp" id="products-ctf">
              <span className="hv-card-tag">CTF-as-a-Service (CTF-aaS)</span>
              <h3 className="hv-card-title">Turnkey Tournament Orchestration</h3>
              <p className="hv-card-desc">
                A platform that helps colleges, companies, and cybersecurity communities organize and host CTF competitions with easy setup, automated scoring, and real-time participant tracking.
              </p>
              <ul className="hv-features">
                <li><span><strong>Easy Competition setup:</strong> Create and manage CTF events with custom challenges, rules, and difficulty levels.</span></li>
                <li><span><strong>Automated Scoring &amp; Ranking:</strong> Track submissions, award points automatically, and display live leaderboards.</span></li>
                <li><span><strong>Flexible Event Support:</strong> Host college-level, corporate, community, and online cybersecurity competitions.</span></li>
              </ul>
              <div className="hv-card-foot">
                <button
                  type="button"
                  className="hv-card-link is-muted"
                  aria-label="View Add-On Services for CTF-as-a-Service"
                  onClick={() => setAddonsOpen(true)}
                >
                  + Add-On Services
                </button>
                <a className="hv-card-link" href={links.competitions}>
                  Host a Competition <span className="hv-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full" delay={0.2}>
            <article className="hv-card is-write" id="products-writeups">
              <span className="hv-card-tag">Writeup Service</span>
              <h3 className="hv-card-title">Comprehensive Challenge Exploit Guides</h3>
              <p className="hv-card-desc">
                ExoQuest provides detailed solutions and explanations for cybersecurity challenges, helping users understand how vulnerabilities work, how challenges are solved, and how to improve their problem-solving skills.
              </p>
              <ul className="hv-features">
                <li><span><strong>100% Challenge Coverage:</strong> Official, verified writeups covering every challenge from web exploitation and crypto to reverse engineering and pwn.</span></li>
                <li><span><strong>Root-Cause &amp; PoC Scripts:</strong> Detailed vulnerability dissection, reproduction steps, attack payload breakdowns, and automated solver scripts.</span></li>
                <li><span><strong>Educational Methodology:</strong> Understand the reasoning behind each solution, explore alternative approaches, and learn new techniques from detailed challenge walkthroughs.</span></li>
              </ul>
              <div className="hv-card-foot">
                <a className="hv-card-link" href={links.writeups}>
                  Writeups <span className="hv-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="hv-live">
          <Reveal>
            <h3 className="hv-h2">Leaderboards that update as teams solve</h3>
            <p className="hv-lede">
              Organisers do not need to tally anything. Submissions are verified on the server and the scoreboard moves as they come in.
            </p>
            <ul className="hv-live-points">
              <li><strong>Waves</strong>Release challenges in stages.</li>
              <li><strong>Announcements</strong>Message every team during the event.</li>
              <li><strong>Staff roles</strong>Give organisers, wardens and moderators the access they need.</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ScoreboardDemo />
          </Reveal>
        </div>
      </div>

      <AddonsModal
        open={addonsOpen}
        onClose={closeAddons}
        onInquire={() => {
          setAddonsOpen(false);
          onNavigate("contact");
        }}
      />
    </section>
  );
}
