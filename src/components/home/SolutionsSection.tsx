"use client";

import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SOLUTIONS } from "@/data/solutions";

export function SolutionsSection() {
  return (
    <section id="solutions" className="hv-section">
      <div className="hv-container">
        <Reveal className="hv-head">
          <h2 className="hv-h2">
            Solutions by <span className="hv-accent">Audience</span>
          </h2>
          <p className="hv-lede">
            Purpose-built cybersecurity capabilities tailored for every phase, from university classrooms to enterprise security teams.
          </p>
        </Reveal>

        <div className="hv-solutions">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <article className="hv-solution" id={s.id}>
                <h3>{s.title}</h3>
                <p className="hv-sub">{s.subtitle}</p>
                <p>{s.copy}</p>
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
