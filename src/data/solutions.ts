export interface Solution {
  id: string;
  title: string;
  subtitle: string;
  copy: string;
  bullets: string[];
}

// Copy is identical to the original SOLUTIONS_DATA in CardSwap.tsx (icons dropped).
export const SOLUTIONS: Solution[] = [
  {
    id: "solutions-colleges",
    title: "Colleges & Universities",
    subtitle: "Turnkey Labs & Automated Verification",
    copy: "Elevate your computer science and cybersecurity education with turnkey hands-on labs and campus CTF tournaments. Eliminate server deployment headaches with automated student grading, syllabus-aligned challenge tracks, and faculty oversight dashboards.",
    bullets: [
      "Automated student grading & homework verification",
      "Inter-university CTF competition hosting",
      "Zero-infrastructure faculty dashboards",
    ],
  },
  {
    id: "solutions-companies",
    title: "Companies & Enterprises",
    subtitle: "Skill Benchmarking & Cyber Readiness",
    copy: "Benchmark real offensive and defensive skills before making key security hires. Replace outdated multiple-choice quizzes with realistic hands-on exploit scenarios, and host internal corporate hackathons that foster a security-first culture.",
    bullets: [
      "Hands-on technical assessment for candidate vetting",
      "Red/Blue team offensive and defensive simulations",
      "Cross-departmental security awareness CTFs",
    ],
  },
  {
    id: "solutions-communities",
    title: "Communities & Clubs",
    subtitle: "High-Concurrency CTFs with Zero DevOps",
    copy: "Host engaging weekly challenges, seasonal leagues, and international hackathons effortlessly. ExoQuest handles backend infrastructure, real-time scoreboards, and discord webhook alerts so you can focus on community growth.",
    bullets: [
      "1-click tournament hosting with zero DevOps overhead",
      "Instant Discord bot role sync & live solve alerts",
      "Collaborative writeup hubs & community rankings",
    ],
  },
  {
    id: "solutions-individuals",
    title: "Individuals & Solvers",
    subtitle: "Hands-on Sandboxes & Verified Badges",
    copy: "From fundamental web vulnerabilities to complex kernel exploits, advance your tradecraft at your own pace. Work through curated challenge tracks, test exploits in isolated sandboxes, and build a verified solver portfolio.",
    bullets: [
      "Progressive difficulty curves from zero to advanced",
      "Instant ephemeral personal sandboxes per challenge",
      "Verifiable skill certifications & public solver badges",
    ],
  },
];
