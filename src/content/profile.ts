export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  /** Projects with a live URL get a screenshot at /projects/<slug>.jpg (see `npm run screenshots`). */
  live?: string;
  repo?: string;
};

export type Role = {
  title: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

export const profile = {
  name: "Chiduso David Arinze",
  headline: "Software engineer",
  location: "Lagos, Nigeria",
  email: "chiduso.arinze@gmail.com",
  github: "https://github.com/chiduso-sh",
  linkedin: "https://www.linkedin.com/in/chiduso-arinze",
  intro:
    "I build web apps end to end — schema, API, interface and deploy — and I care about the parts users never see working.",
  about: [
    "I'm a software engineer based in Lagos. Most of what I ship is TypeScript: Next.js or React on the front, Node.js and Postgres behind it, deployed and running rather than sitting in a repo.",
    "By day I'm an engineering intern on payment disbursement APIs: debugging payout failures, tracing transactions through production data and reproducing integration issues in the sandbox. It taught me that money moves in integer minor units, requests must be idempotent, and the audit trail matters as much as the fix.",
  ],
};

export const projects: Project[] = [
  {
    slug: "sesh-logs",
    name: "Sesh logs",
    summary:
      "Workout-reflection tracker. Log sessions with sets, reps and weight, write a reflection, and keep a streak computed from your history.",
    stack: ["React", "Express", "PostgreSQL", "JWT auth"],
    live: "https://seshlogs.vercel.app",
    repo: "https://github.com/chiduso-sh/sesh-logs",
  },
  {
    slug: "verdant-supply-co",
    name: "Verdant Supply Co.",
    summary:
      "E-commerce demo with Google sign-in, a cart shared live with an Expo mobile app, orders persisted to Postgres and confirmation emails.",
    stack: ["Next.js", "Drizzle", "Neon Postgres", "Auth.js", "Expo"],
    live: "https://verdant-supply-co.vercel.app",
    repo: "https://github.com/chiduso-sh/verdant-supply-co",
  },
  {
    slug: "datacoupon",
    name: "Datacoupon",
    summary:
      "Platform for creating, tracking and redeeming mobile data coupons, with a full admin backend. Built solo for Muzzlab Technologies.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT auth"],
    live: "https://www.datacoupon.ng",
    repo: "https://github.com/chiduso-sh/glocoupon",
  },
  {
    slug: "wsh-alive",
    name: "WSH Alive",
    summary:
      "Fitness and wellness journal with a Gemini-powered assistant that finds articles, opens pages and signs visitors up to a double opt-in newsletter.",
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Resend"],
    live: "https://wsh-alive.vercel.app",
    repo: "https://github.com/chiduso-sh/wsh-alive",
  },
  {
    slug: "geldboerse",
    name: "Geldbörse",
    summary:
      "Android budgeting app that logs income and spending from Nigerian bank and fintech alerts, then asks for a one-tap category. Data never leaves the phone.",
    stack: ["Kotlin", "Jetpack Compose"],
  },
];

export const experience: Role[] = [
  {
    title: "Engineering Intern",
    company: "Chrisborough Solutions",
    period: "May 2026 — Present",
    location: "Lagos · Hybrid",
    points: [
      "Debug failures on the payout API: reproduce the behaviour, isolate the failure point, and pin the cause to the integration, the request payload or the platform.",
      "Trace transaction state through production data with SQL and Metabase to establish what actually happened against what was reported.",
      "Test API behaviour in the sandbox with Postman, checking payloads, status codes and error responses, so every escalated issue comes with a confirmed reproduction.",
      "Work directly with partners' technical contacts to resolve integration issues.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Kotlin", "SQL"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Jetpack Compose"],
  Backend: ["Node.js", "Express", "PostgreSQL", "MySQL", "MongoDB", "Drizzle"],
  Tooling: ["Git", "Postman", "Metabase", "Vercel", "REST APIs"],
};
