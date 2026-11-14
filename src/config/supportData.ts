export interface SupportQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface SupportCategory {
  id: string;
  title: string;
  questions: SupportQuestion[];
}

export const SUPPORT_CATEGORIES: SupportCategory[] = [
  {
    id: "general-accounts",
    title: "General & Accounts",
    questions: [
      {
        id: "ga-1",
        question: "How do I create and manage my ExoQuest account?",
        answer:
          "You can create an account at accounts.exoquest.dev or by clicking 'Start Practicing' on the platform. All progress, level tiers, badges, and solve histories are automatically synchronized across the Practice, Competition, and Writeup portals under your single ExoQuest identity.",
      },
      {
        id: "ga-2",
        question: "How do I reset my password or recover account access?",
        answer:
          "Navigate to accounts.exoquest.dev/forgot-password and enter your registered email address. You will receive an instant password reset link. If you authenticated using a third-party provider (such as GitHub or Google), continue signing in with that respective OAuth account.",
      },
      {
        id: "ga-3",
        question: "Can I change my username or profile details?",
        answer:
          "Yes, visit accounts.exoquest.dev/profile to update your handle, bio, region, and notification preferences. Changes propagate across platform scoreboards immediately.",
      },
      {
        id: "ga-4",
        question: "How does the operator leveling and XP system work?",
        answer:
          "You earn XP for every validated flag submission, first-blood solve on active challenges, and published community writeup. As your XP grows, your operator level upgrades, unlocking higher-tier badges and leaderboard rankings.",
      },
    ],
  },
  {
    id: "practices-labs",
    title: "Practices & Dynamic Labs",
    questions: [
      {
        id: "pl-1",
        question: "How do dynamic challenge instances and container lifecycles work?",
        answer:
          "Dynamic challenges spin up dedicated, isolated Docker containers on-demand with private ports. Each container runs with an active lease timer (typically 15-30 minutes) which you can renew or terminate at any time right from the challenge modal.",
      },
      {
        id: "pl-2",
        question: "What is the standard flag format for ExoQuest challenges?",
        answer:
          "All official challenges use the flag format EXOQ{...} unless explicitly stated otherwise in the challenge description. Flags are case-sensitive and must be submitted with the exact prefix and curly brackets.",
      },
      {
        id: "pl-3",
        question: "My challenge container isn't reachable or timed out. What should I do?",
        answer:
          "If an instance becomes unresponsive or times out, click 'Reset / Renew' in the challenge modal to allocate a fresh port, or click 'Stop' and re-launch. If the issue persists, reach out to contact@exoquest.dev to flag the challenge for immediate review by our DevOps team.",
      },
      {
        id: "pl-4",
        question: "What challenge categories are available on the Practice platform?",
        answer:
          "The Practice platform hosts handcrafted challenges across 7 categories: Web Exploitation, Binary Exploitation (Pwn), Cryptography, Reverse Engineering, Digital Forensics, Cloud Security, and Open Source Intelligence (OSINT).",
      },
    ],
  },
  {
    id: "competitions-tournaments",
    title: "Competitions & Tournaments",
    questions: [
      {
        id: "ct-1",
        question: "How can our university, club, or enterprise host a CTF on ExoQuest?",
        answer:
          "ExoQuest offers turnkey CTF-as-a-Service with auto-scaling infrastructure, real-time dynamic scoreboards, jeopardy/attack-defense formats, and anti-cheat monitoring. Reach out to contact@exoquest.dev or visit competitions.exoquest.dev to configure your custom event.",
      },
      {
        id: "ct-2",
        question: "How do team registrations and invitations work for competitions?",
        answer:
          "Team captains create a team under the Competition portal and share a unique invite link or join code with teammates. Each team member authenticates with their ExoQuest account to link their participation.",
      },
      {
        id: "ct-3",
        question: "How does dynamic scoring work during live competitions?",
        answer:
          "Competitions support dynamic decay scoring where challenge point values automatically scale down as more teams solve them, rewarding difficult problems and early solves.",
      },
      {
        id: "ct-4",
        question: "What anti-cheat and fairness mechanisms are enforced?",
        answer:
          "ExoQuest monitors concurrent session origins, container anomaly logs, flag sharing signatures, and rapid automated brute-force attempts. Flag sharing or infrastructure tampering results in immediate disqualification.",
      },
    ],
  },
  {
    id: "writeups-research",
    title: "Writeups & Community Research",
    questions: [
      {
        id: "wr-1",
        question: "What are the rules and guidelines for submitting challenge writeups?",
        answer:
          "Writeups must be original, clearly explain the vulnerability analysis, and provide educational value. Writeups for active, running competitions are strictly embargoed until the competition concludes, while Practice platform writeups can be submitted for review anytime.",
      },
      {
        id: "wr-2",
        question: "How are submitted writeups reviewed and published?",
        answer:
          "Once submitted, our challenge curating team reviews the methodology for clarity and accuracy. Approved writeups are published to writeups.exoquest.dev and award bonus platform XP to the author.",
      },
      {
        id: "wr-3",
        question: "Can I edit or update a published writeup?",
        answer:
          "Yes, you can revise your submission directly from your writeups dashboard. Revisions undergo a lightweight editorial check before updates go live.",
      },
    ],
  },
  {
    id: "troubleshooting-support",
    title: "Platform Stability & Technical Inquiries",
    questions: [
      {
        id: "ts-1",
        question: "How do I report a security vulnerability or platform bug?",
        answer:
          "If you encounter a platform bug or security vulnerability, please report it via our support contact form or email security@exoquest.dev with reproduction steps and logs.",
      },
      {
        id: "ts-2",
        question: "Which web browsers are officially supported?",
        answer:
          "ExoQuest is optimized for modern Chromium-based browsers (Chrome, Edge, Brave), Firefox, and Safari on desktop and mobile platforms.",
      },
      {
        id: "ts-3",
        question: "What are the rate limits on flag submissions?",
        answer:
          "To ensure fair play, flag submission endpoints have a standard rate limit of 5 attempts per 30 seconds per challenge. Automated fuzzing or brute-forcing of flag inputs is prohibited.",
      },
    ],
  },
];

export interface DocumentationItem {
  id: string;
  title: string;
  content: string;
}

export const PLATFORM_DOCUMENTATION: DocumentationItem[] = [
  {
    id: "doc-1",
    title: "1. Rules of Engagement & Platform Ethics",
    content:
      "ExoQuest is an isolated educational cybersecurity environment. All challenge actions, vulnerability investigations, and exploits must be targeted solely against the assigned ephemeral instance. Do not attempt denial-of-service against the platform infrastructure or probe sibling tenants.",
  },
  {
    id: "doc-2",
    title: "2. Dynamic Docker Sandboxes",
    content:
      "Challenges marked with dynamic container tags launch an independent Docker instance mapped to a high-range port on localhost or our cloud node cluster. Containers automatically expire after their lease timer. If you require more time, click the 'Renew' action in the practice modal.",
  },
  {
    id: "doc-3",
    title: "3. CTF Scoring & Realtime Hub",
    content:
      "Jeopardy scoreboards use dynamic decay or fixed point allocations based on solve counts. First-blood achievements award bonus XP. Solves and scoreboard standings update in real-time via authenticated WebSocket telemetry.",
  },
  {
    id: "doc-4",
    title: "4. Writeups & Knowledge Sharing",
    content:
      "Upon solving a practice challenge, participants are invited to write and submit step-by-step methodology reviews. Once reviewed by our challenge curating team, writeups become accessible to the wider community on writeups.exoquest.dev.",
  },
  {
    id: "doc-5",
    title: "5. Flag Submission Guidelines",
    content:
      "All official challenges use the flag format EXOQ{...} unless explicitly stated otherwise in the challenge description. Flags are case-sensitive and must be submitted with the exact prefix and brackets without extra whitespace.",
  },
];


