/** English (en-US) version of `profile.ts`. Keep facts in sync with the pt-BR source. */
import type { Content } from "./content";
import { identity, cases } from "./profile";

const link = (id: string) => cases.find((c) => c.id === id)?.links;

export const content: Content = {
  identity: {
    ...identity,
    role: "Senior Software Engineer",
    tagline: "Building scalable mobile experiences.",
    summary:
      "Senior software engineer focused on mobile with React Native and on AI-assisted software engineering. For 6+ years I've built iOS and Android apps across healthcare, fintech, mobility and agribusiness, now shipping to more than 8 million users. I work across the whole cycle: architecture, native integrations, quality and the release pipeline, with AI agents automating the repetitive steps.",
    location: "Brazil",
    availability: "Open to conversations about senior mobile roles",
  },

  metrics: [
    {
      id: "users",
      to: 8,
      suffix: "M+",
      label: "Users reached with every release",
      detail:
        "I ship releases of the Unimed superapp to more than 8 million users on Android and iOS. Before that, I ran weekly releases for more than 100,000 users at Localiza&Co, all monitored and with zero incidents.",
      source: "Yuni Digital · Unimed",
    },
    {
      id: "tests",
      from: 3,
      to: 215,
      label: "Automated test suites",
      detail:
        "I set up the testing infrastructure of the Unimed superapp with Jest and React Native Testing Library, taking it from 3 active test files to 215 suites and more than 1,700 tests.",
      source: "Yuni Digital · Unimed",
    },
    {
      id: "rating",
      from: 4.3,
      to: 4.8,
      decimals: 1,
      label: "App store rating",
      detail:
        "A/B tests showed the review flow was a bottleneck in the user journey. Rethinking when and how the app asks for a review raised the store rating and, with it, retention and engagement.",
      source: "Localiza&Co",
    },
    {
      id: "support",
      to: 60,
      prefix: "−",
      suffix: "%",
      label: "Support tickets",
      detail:
        "A self-service digital scheduling flow replaced a journey that depended on the support team, cutting tickets by up to 60%.",
      source: "Localiza&Co",
    },
    {
      id: "images",
      to: 70,
      prefix: "+",
      suffix: "%",
      label: "Image loading performance",
      detail:
        "Optimizing how images are consumed from the CMS, along with refactoring critical libraries, improved loading performance by up to 70%.",
      source: "Localiza&Co",
    },
  ],

  cases: [
    {
      id: "review",
      company: "Localiza&Co",
      period: "2022 — 2024",
      title: "Asking for a review at the right moment",
      lede: "Treating a one-line native API call as a product surface.",
      context:
        "A mobility app with more than 100,000 active users, where the store rating shapes acquisition and trust.",
      problem:
        "The rating sat at 4.3. A/B tests pointed to the review flow itself as one of the main bottlenecks in the user journey.",
      role: "Mobile engineer on the in-app review flow, from experimentation to implementation and production monitoring.",
      decisions: [
        "Use A/B tests to find where the journey broke before changing anything.",
        "Refine when review prompts appear instead of asking more often.",
        "Improve how each response is handled, so the prompt respects the user's moment.",
      ],
      outcome: "The rating rose from 4.3 to 4.8, a jump reflected in retention and engagement.",
      metric: { value: "4.3 → 4.8", label: "store rating" },
      stack: ["React Native", "TypeScript", "A/B testing", "In-App Review (iOS/Android)", "Analytics"],
      diagram: "ab-review",
    },
    {
      id: "scheduling",
      company: "Localiza&Co",
      period: "2022 — 2024",
      title: "Turning a phone call into a self-service flow",
      lede: "The best support ticket is the one nobody has to open.",
      context: "Scheduling required contacting the support team, which generated a high volume of tickets.",
      problem:
        "Support time went into a task users could do themselves, and they had no autonomy over a routine step.",
      role: "I built the new digital scheduling flow in the app.",
      decisions: [
        "Favor a simple, intuitive flow over an exhaustive one.",
        "Move the entire task into the app, so it can be completed without human contact.",
      ],
      outcome: "Support tickets dropped by up to 60%, freeing up the support team and giving users autonomy.",
      metric: { value: "−60%", label: "support tickets" },
      stack: ["React Native", "TypeScript", "REST APIs"],
      diagram: "scheduling",
    },
    {
      id: "superapp",
      company: "Yuni Digital · Unimed",
      period: "2024 — present",
      title: "One app, many services: the Unimed superapp",
      lede: "Bringing very different services together without paying for it in performance.",
      context:
        "The Unimed superapp brings a range of healthcare services into a single mobile experience for more than 8 million users on Android and iOS.",
      problem:
        "Every new service adds weight. The challenge was to centralize them without compromising performance or scalability.",
      role: "Senior React Native engineer building core flows, biometrics and shared platform capabilities.",
      decisions: [
        "Build on React Native's New Architecture (Fabric, TurboModules and JSI).",
        "Ship over-the-air updates with CodePush and hot-updater to shorten the feedback loop.",
        "Structure notifications on OneSignal as a capability every module can rely on.",
        "Connect gamification flows to IoT devices and optimize file management.",
        "Build up the automated test base, from 3 files to 215 suites, so the app can grow safely.",
      ],
      outcome:
        "A modern, unified experience that raised the app's perceived value and lowered operating costs.",
      metric: { value: "8M+", label: "users per release" },
      stack: ["React Native", "TypeScript", "Fabric", "TurboModules", "JSI", "OneSignal", "CodePush", "Jest", "IoT"],
      diagram: "superapp",
      links: link("superapp"),
    },
    {
      id: "release",
      company: "Magnetis",
      period: "2021 — 2022",
      title: "From days to minutes: releasing a shared library",
      lede: "When a release is slow, every team that depends on it slows down too.",
      context:
        "Brazil's first digital investment manager, where an open-source library was used by several teams.",
      problem:
        "Publishing that library took days, which delayed feature development and caused rework across teams.",
      role: "I improved and automated the release process. I also worked on unified navigation and a large user-base migration.",
      decisions: [
        "Automate the release cycle end to end instead of optimizing isolated manual steps.",
        "Unify navigation for different customer profiles with an architecture focused on simplicity.",
        "Plan the user-base migration so it happened without disruption, something critical for trust in a fintech.",
      ],
      outcome:
        "Library releases went from days to minutes, speeding up delivery for every team that used it.",
      metric: { value: "days → min", label: "release time" },
      stack: ["React Native", "TypeScript", "CI/CD", "Open source", "Component typing"],
      diagram: "release",
    },
    {
      id: "agents",
      company: "Yuni Digital · Unimed",
      period: "2024 — present",
      title: "AI agents in the development cycle",
      lede: "Automating what repeats so the team can focus on what takes judgment.",
      context:
        "The Unimed superapp team works on Azure DevOps, with a pull request, code review and release flow that repeats with every delivery.",
      problem:
        "Opening PRs, doing the first review pass and preparing releases are recurring tasks that take engineering time and depend on knowing the project's conventions.",
      role: "I built the automations with Claude Code, AI agents and Agent Skills, and helped spread AI-assisted development across the team.",
      decisions: [
        "Version the project's technical context in AGENTS.md, so the agents follow the same conventions as the team.",
        "Turn each recurring task into an Agent Skill: creating pull requests, code review and release preparation.",
        "Orchestrate the agents inside Azure DevOps, where the team already works, instead of building a parallel tool.",
      ],
      outcome:
        "PRs, reviews and release preparation now run on automated flows that follow the project's standards, and AI-assisted development became a team practice.",
      stack: ["Claude Code", "AI Agents", "Agent Skills", "Agent Orchestration", "AGENTS.md", "Azure DevOps"],
      diagram: "agents",
    },
  ],

  sideProjects: [
    {
      label: "ContactApp",
      href: "https://github.com/albertozaranza/contact-app-expo",
      external: true,
      description: "Contact management and chat app.",
      stack: "Expo · Firebase",
    },
    {
      label: "Coding Aracati",
      href: "https://codingaracati.github.io/landing-page",
      external: true,
      description: "Landing page for a local tech community.",
      stack: "Web",
    },
  ],

  disciplines: [
    {
      id: "architecture",
      title: "Mobile Architecture",
      principle: "Structure that survives growth.",
      body: "Modular boundaries, intentional navigation architecture and the New Architecture where it pays off, so the codebase absorbs new teams and new products without losing speed.",
      evidence: [
        "Superapp that centralizes healthcare services at Yuni Digital",
        "Unified navigation for multiple customer profiles at Magnetis",
        "Defined the architecture and technology choices as CTO at hooney+",
        "MVP architected from scratch through to store release at ioasys",
      ],
      tools: ["React Native", "TypeScript", "Expo", "React Navigation", "Redux Toolkit", "Zustand", "React Query", "Fabric", "JSI"],
    },
    {
      id: "performance",
      title: "Performance Engineering",
      principle: "Measure first, then optimize.",
      body: "Profiling before refactoring. Lists, images and critical libraries are where mobile apps usually drop frames, so that's where I start.",
      evidence: [
        "Image loading up to 70% faster through CMS optimization",
        "Refactoring and migration of critical libraries with zero incidents",
        "List virtualization with FlatList, SectionList and FlashList",
      ],
      tools: ["Reanimated", "FlashList", "React DevTools", "Firebase Performance"],
    },
    {
      id: "native",
      title: "Native Integrations",
      principle: "Bridging platforms without leaking complexity.",
      body: "Comfortable on both sides of the bridge: TurboModules, iOS and Android quirks, third-party SDKs and hardware, wrapped in APIs the product team can use.",
      evidence: [
        "Face recognition and liveness detection for sign-up, authentication and account recovery in the Unimed superapp",
        "Liveness check with the Unico SDK, migrated from a native Bridge to a WebView at MB Labs",
        "Gamification flows connected to IoT devices",
        "Notification platform with OneSignal",
        "Native work with Java/Kotlin since the start of my career",
      ],
      tools: ["TurboModules", "Vision Camera", "Android", "iOS", "Kotlin/Java", "OneSignal"],
    },
    {
      id: "design-systems",
      title: "Design Systems",
      principle: "Consistency is infrastructure.",
      body: "Typed, documented components shared across teams turn design decisions into defaults and make the right way the easy way.",
      evidence: [
        "Improved component typing for a better developer experience at Magnetis",
        "Code standards that raised productivity and quality at Localiza&Co",
      ],
      tools: ["React", "Storybook", "TypeScript"],
    },
    {
      id: "observability",
      title: "Observability",
      principle: "Know before the user tells you.",
      body: "Crash reporting, performance traces and product analytics from day one, so production is something you read, not something you guess.",
      evidence: [
        "100% of failures and API integrations monitored at MB Labs",
        "100% of releases monitored with BugSnag and Datadog at Localiza&Co",
        "Analytics events across onboarding and Home to support product decisions",
      ],
      tools: ["BugSnag", "Datadog", "Sentry", "Firebase"],
    },
    {
      id: "delivery",
      title: "Continuous Delivery",
      principle: "Small, frequent, reversible.",
      body: "Automated pipelines, staged rollouts and over-the-air updates keep releases boring, which is exactly the point.",
      evidence: [
        "Releases to more than 8 million users of the Unimed superapp on Android and iOS",
        "Weekly releases to more than 100,000 users with zero incidents",
        "Test base grown from 3 files to 215 suites and more than 1,700 tests",
        "Library release time cut from days to minutes",
        "Automated distribution with Fastlane and Firebase App Distribution",
      ],
      tools: ["Azure DevOps", "GitHub Actions", "Fastlane", "Firebase App Distribution", "CodePush", "Jest", "React Native Testing Library"],
    },
    {
      id: "ai",
      title: "AI-Assisted Engineering",
      principle: "Automate the repetitive, review what matters.",
      body: "I use Claude Code, AI agents and Agent Skills to take the repetitive steps of the development cycle out of the way, with technical context versioned in the repository so the agents work the way the team works.",
      evidence: [
        "Automated pull request creation, code review and release preparation with AI agents on Azure DevOps",
        "Project technical context structured in AGENTS.md",
        "AI-assisted development adopted across the team at Yuni Digital",
      ],
      tools: ["Claude Code", "AI Agents", "Agent Skills", "Agent Orchestration", "Gemini", "Azure DevOps"],
    },
    {
      id: "ux",
      title: "User Experience",
      principle: "Ship, measure, refine.",
      body: "I treat UX as an engineering responsibility: hypotheses, experiments and metrics, close to the design and business teams.",
      evidence: [
        "Store rating from 4.3 to 4.8 with UX changes validated by A/B tests",
        "Up to 60% fewer support tickets after a self-service flow",
      ],
      tools: ["A/B testing", "Analytics", "Experimentation"],
    },
  ],

  experience: [
    {
      company: "Yuni Digital",
      role: "Senior React Native Engineer",
      start: "Jul 2024",
      end: "present",
      current: true,
      domain: "Healthcare",
      summary:
        "Building Unimed's healthcare superapp for members and affiliated physicians: a mobile experience for more than 8 million users.",
      highlights: [
        "Face recognition for sign-up, authentication and account recovery, with liveness detection and biometric provider integrations.",
        "Testing infrastructure with Jest and React Native Testing Library: from 3 active files to 215 suites and more than 1,700 tests.",
        "Automated pull requests, code review and release preparation with Claude Code, AI agents and Agent Skills integrated with Azure DevOps.",
        "Reimbursement, electronic health records, telehealth, health programs, IoT-connected gamification and offline mode.",
        "Architecture on Fabric, TurboModules and JSI, OTA updates via CodePush and hot-updater, and notifications with OneSignal.",
      ],
    },
    {
      company: "MB Labs",
      role: "Senior React Native Engineer",
      start: "Jun 2025",
      end: "Nov 2026",
      domain: "E-commerce",
      summary:
        "Evolving React Native apps with a focus on architecture, native integrations, performance, observability and delivery quality.",
      highlights: [
        "Liveness check with the Unico SDK, migrating the native Bridge integration to a WebView to simplify maintenance and broaden compatibility.",
        "Monitoring expanded to 100% of failures and API integrations.",
        "Automated versioning and distribution with Fastlane and Firebase App Distribution.",
        "Migration from Responsys to Emarsys and Analytics events across the onboarding and Home journey.",
      ],
    },
    {
      company: "hooney+",
      role: "CTO & Tech Lead",
      start: "Apr 2025",
      end: "Dec 2025",
      domain: "Technical leadership",
      summary:
        "Led the technology strategy: defined the architecture, chose technologies and organized cross-functional squads.",
      highlights: [
        "A culture of collaboration, ownership and continuous improvement across squads.",
        "Engineering management: aligning priorities, tracking delivery and raising the teams' technical maturity.",
        "Alignment between technology and business, focused on quality, scalability and user impact.",
      ],
    },
    {
      company: "Localiza&Co",
      role: "React Native Engineer",
      start: "Aug 2022",
      end: "May 2024",
      domain: "Mobility",
      summary: "Evolving a mobile app used by more than 100,000 active users.",
      highlights: [
        "Store rating from 4.3 to 4.8 after review-flow improvements validated by A/B tests.",
        "Digital scheduling flow that cut support tickets by up to 60%.",
        "Image loading up to 70% faster and critical libraries refactored with zero incidents.",
        "Weekly releases, 100% monitored with BugSnag and Datadog.",
      ],
    },
    {
      company: "Magnetis",
      role: "React Native Engineer",
      start: "Jul 2021",
      end: "Aug 2022",
      domain: "Fintech",
      summary: "Brazil's first digital investment manager.",
      highlights: [
        "Open-source library release cycle cut from days to minutes.",
        "Unified navigation for different customer profiles.",
        "Large user-base migration with no disruption.",
      ],
    },
    {
      company: "ioasys",
      role: "React Native Engineer",
      start: "Feb 2020",
      end: "Jun 2021",
      domain: "Product studio",
      summary: "Turned a product idea into a working app, from architecture to store release.",
      highlights: [
        "MVP built from scratch and validated with real users.",
        "Scaled from 100 to 10,000 users with stable performance.",
      ],
    },
    {
      company: "IFCE",
      role: "Mobile Developer",
      start: "Jan 2018",
      end: "Jan 2020",
      domain: "Public sector",
      summary: "Geospatial mapping system to support data-driven public policy.",
      highlights: [
        "Mapped and analyzed around 100 commercial establishments with Java/Kotlin.",
        "Optimized an app with a limited database for around 50 concurrent users.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. in Computer Science",
    school: "Federal Institute of Ceará (IFCE)",
    period: "2015 — 2021",
  },

  navigation: [
    { label: "Impact", href: "#impact" },
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#approach" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
  ],
};
