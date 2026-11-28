import type { ReactNode } from "react";

export interface AddonService {
  title: string;
  description: string;
  icon: ReactNode;
}

const svg = (children: ReactNode) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// Copy matches the original ADDON_SERVICES in ProductsView.tsx.
export const ADDON_SERVICES: AddonService[] = [
  {
    title: "Cheat Detection",
    description: "Detect suspicious activity to ensure fair and secure competitions.",
    icon: svg(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>),
  },
  {
    title: "Docker Instances",
    description: "Isolated Docker containers for each contestant with automatic cleanup.",
    icon: svg(<><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>),
  },
  {
    title: "Question Creation",
    description: "Custom handcrafted challenges with flags, writeups, and hints.",
    icon: svg(<><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>),
  },
  {
    title: "First Blood",
    description: "Instant solve alerts, and bonus scoring telemetry for the fastest solvers.",
    icon: svg(<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />),
  },
  {
    title: "Dynamic Flags",
    description: "Unique, cryptographically generated flag values per participant or team to eliminate answer sharing.",
    icon: svg(<><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" /></>),
  },
  {
    title: "Rate Limiting",
    description: "Automated brute-force protection, request throttling, and API security against DDoS attacks.",
    icon: svg(<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>),
  },
];
