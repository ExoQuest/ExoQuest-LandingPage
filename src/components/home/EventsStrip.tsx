"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { EVENTS, type EventPoster } from "@/data/events";

function Poster({ event }: { event: EventPoster }) {
  const meta = [event.date, event.venue].filter(Boolean).join(" · ");
  return (
    <li className="hv-poster">
      <div className="hv-poster-frame">
        {event.image ? (
          <Image
            src={event.image}
            alt={`${event.title} poster`}
            fill
            sizes="(max-width: 640px) 78vw, 320px"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className="hv-poster-soon">
            <span className="hv-soon-ver" aria-hidden="true">
              {event.title.match(/\d+\.\d+/)?.[0] ?? ""}
            </span>
            <span className="hv-soon-name">{event.title.replace(/\s*\d+\.\d+/, "")}</span>
            <span className="hv-soon-tag">Coming Soon</span>
          </div>
        )}
      </div>
      <div className="hv-poster-cap">
        <div>
          <h3 className="hv-poster-title">{event.title}</h3>
          {meta && <p className="hv-poster-meta">{meta}</p>}
        </div>
        <span className={`hv-status${event.status === "upcoming" ? " is-upcoming" : ""}`}>
          {event.status === "upcoming" ? "Upcoming" : "Completed"}
        </span>
      </div>
    </li>
  );
}

export function EventsStrip() {
  const stripRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = stripRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".hv-poster");
    const step = (card?.offsetWidth ?? 320) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="trust" className="hv-section">
      <div className="hv-container">
        <Reveal className="hv-events-head">
          <div className="hv-head">
            <h2 className="hv-h2">Events</h2>
            <p className="hv-lede">Authentic competition track record under live tournament pressure.</p>
          </div>
          <div className="hv-arrows">
            <button type="button" className="hv-arrow-btn" aria-label="Previous events" onClick={() => scrollBy(-1)} disabled={!canPrev}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="hv-arrow-btn" aria-label="Next events" onClick={() => scrollBy(1)} disabled={!canNext}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul
            ref={stripRef}
            className="hv-strip"
            tabIndex={0}
            aria-label="Event posters, scroll horizontally"
            onScroll={update}
          >
            {EVENTS.map((e) => (
              <Poster key={e.id} event={e} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
