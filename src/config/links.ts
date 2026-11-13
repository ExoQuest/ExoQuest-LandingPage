"use client";

import { useState, useEffect } from "react";

/**
 * Service URLs for ExoQuest applications.
 *
 * Defaults:
 * 1. Practice Platform:
 *    - Development: http://localhost:3001
 *    - Production:  https://practices.exoquest.dev
 * 2. Competition Orchestration (Host a Competition):
 *    - Development: http://localhost:3002
 *    - Production:  https://competitions.exoquest.dev
 * 3. Writeup Service:
 *    - Development: http://localhost:3003
 *    - Production:  https://writeups.exoquest.dev
 *
 * Environment variable overrides:
 * - NEXT_PUBLIC_PRACTICE_URL
 * - NEXT_PUBLIC_COMPETITIONS_URL
 * - NEXT_PUBLIC_WRITEUPS_URL
 */

export interface ServiceLinks {
  practice: string;
  competitions: string;
  writeups: string;
}

const getDefaultLinks = (): ServiceLinks => {
  const isDev = process.env.NODE_ENV === "development";
  return {
    practice:
      process.env.NEXT_PUBLIC_PRACTICE_URL ||
      (isDev ? "http://localhost:3001" : "https://practices.exoquest.dev"),
    competitions:
      process.env.NEXT_PUBLIC_COMPETITIONS_URL ||
      (isDev ? "http://localhost:3002" : "https://competitions.exoquest.dev"),
    writeups:
      process.env.NEXT_PUBLIC_WRITEUPS_URL ||
      (isDev ? "http://localhost:3003" : "https://writeups.exoquest.dev"),
  };
};

export const SERVICE_LINKS: ServiceLinks = getDefaultLinks();

export function getServiceUrl(service: keyof ServiceLinks): string {
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isProdHost = host.includes("exoquest.dev");
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith(".local") ||
      host.startsWith("192.168.") ||
      host.startsWith("10.");

    if (!isProdHost && (isLocal || process.env.NODE_ENV === "development")) {
      if (service === "practice") {
        return process.env.NEXT_PUBLIC_PRACTICE_URL || "http://localhost:3001";
      }
      if (service === "competitions") {
        return process.env.NEXT_PUBLIC_COMPETITIONS_URL || "http://localhost:3002";
      }
      if (service === "writeups") {
        return process.env.NEXT_PUBLIC_WRITEUPS_URL || "http://localhost:3003";
      }
    }
  }

  // SSR or production fallback
  return SERVICE_LINKS[service];
}

export function useServiceLinks(): ServiceLinks {
  const [links, setLinks] = useState<ServiceLinks>(getDefaultLinks);

  useEffect(() => {
    setLinks({
      practice: getServiceUrl("practice"),
      competitions: getServiceUrl("competitions"),
      writeups: getServiceUrl("writeups"),
    });
  }, []);

  return links;
}
