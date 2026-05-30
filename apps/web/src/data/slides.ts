/**
 * AURA — Autonomous Urban Resident Assistant
 */
export type SlideKind =
  | "cover"
  | "statement"
  | "solution"
  | "compare"
  | "features"
  | "actions"
  | "pipeline"
  | "table"
  | "impact"
  | "swot"
  | "feasibility"
  | "demo"
  | "framework"
  | "close";

export type Slide = {
  id: string;
  kind: SlideKind;
  /** Set true to skip in the live deck without deleting content */
  hidden?: boolean;
  kicker?: string;
  title: string;
  acronym?: string;
  headline?: string;
  body?: string;
  bullets?: string[];
  gridCards?: { label: string; expanded: string }[];
  rows?: { label: string; value: string; detail?: string }[];
  pipeline?: { inputs: string[]; core: string; outputs: string[] };
  table?: { cols: string[]; rows: string[][] };
  actions?: { step: string; verb: string; summary: string; expanded: string }[];
  compare?: { wait: string[]; now: string[] };
  features?: { title: string; summary: string; expanded: string }[];
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  lines?: string[];
};

export const slides: Slide[] = [
  {
    id: "cover",
    kind: "cover",
    kicker: "Global city of the future · Robot helper",
    title: "AURA",
    acronym: "Autonomous Urban Resident Assistant",
    headline: "Your city has an app. Visitors still get lost at the plaza.",
    body: "AURA drives through your global city—malls, parks, towers, and streets—answers questions, spots problems, and sends simple reports to city management.",
  },
  {
    id: "problem",
    kind: "statement",
    kicker: "1 · The problem",
    title: "Future cities are hard to run day to day",
    body: "You invest in smart apps, security, and world-class amenities—but people still struggle with basic things on the ground.",
    gridCards: [
      {
        label: "Can't find places",
        expanded:
          "Visitors and new residents struggle to find towers, shops, transit stops, and events. Apps and signs help a little, but people still end up at the security desk asking for directions.",
      },
      {
        label: "Fixes come late",
        expanded:
          "Broken lights, overflowing trash, and similar issues often get fixed only after someone complains. Problems sit on the ground longer than they should in a city that's supposed to feel premium.",
      },
      {
        label: "Help has gaps",
        expanded:
          "Security can't be on every path at once. Some seniors and families hesitate to flag when they need help—so small situations can linger before staff even know.",
      },
      {
        label: "Feedback is slow",
        expanded:
          "City management often hears from people too late—sometimes only through a once-a-year survey. Day-to-day friction rarely shows up in time to change plans.",
      },
    ],
  },
  {
    id: "fragmented",
    kind: "compare",
    kicker: "Today",
    title: "Too many tools. No one on the street to tie it together.",
    compare: {
      wait: [
        "Digital maps and signs that go out of date",
        "Guards on fixed routes—they can't cover the whole city",
        "Email surveys most people ignore",
        "The security desk becomes the info booth",
      ],
      now: [
        "A robot that knows this city district and gives directions",
        "Each patrol can include photos and location for repairs",
        "Short, optional questions—no names attached",
        "Security sees where the robot is when someone needs help",
      ],
    },
  },
  {
    id: "solution",
    kind: "solution",
    hidden: true,
    kicker: "2 · The solution",
    title: "One robot. Many jobs.",
    headline: "AURA is not a delivery bot. It's your global city's helper on wheels.",
    body: "It moves through retail streets, parks, residential towers, and event plazas—helping people, flagging fixes, supporting festivals, and listening to feedback.",
  },
  {
    id: "features",
    kind: "features",
    hidden: true,
    kicker: "What it does",
    title: "Five jobs on every patrol",
    features: [
      {
        title: "Directions & help",
        summary: "Find places and get walking directions on the street.",
        expanded:
          "Residents and visitors ask where to go—a café, a tower, tonight's show, a shuttle stop. AURA answers using this city's map and can walk part of the way with someone on approved paths. That takes pressure off the security desk and helps people feel welcome in a large global city.",
      },
      {
        title: "Spot problems",
        summary: "Flag broken lights and trash with a photo and map pin.",
        expanded:
          "While patrolling, AURA looks for issues like dead streetlights, overflowing bins, damaged signs, or bad pavement. It opens a repair request with a photo and exact location. Staff review before sending a crew—so fixes start from evidence, not from a late complaint call.",
      },
      {
        title: "Help for kids & seniors",
        summary: "Stay with someone who needs help until security arrives.",
        expanded:
          "If a child or senior presses help—or asks in plain language—AURA stays calm and nearby, alerts security, and shares its live location on the map. It does not replace medics or police; it bridges the gap until trained staff take over.",
      },
      {
        title: "Event helper",
        summary: "Answer festival questions so you need fewer roaming staff.",
        expanded:
          "During concerts and city festivals, AURA switches to event mode: start times, maps, restroom and gate routes, and short promos from local tenants. Guests get answers on the spot instead of hunting for a staff member in a crowd.",
      },
      {
        title: "Ask residents (anonymous)",
        summary: "Short optional surveys—no names attached.",
        expanded:
          "AURA asks quick questions while out and about—how was the shuttle wait, how was the event—only if the person opts in. Answers are combined by zone with no names, then rolled into a weekly summary for city management to plan what to improve next.",
      },
    ],
  },
  {
    id: "actions",
    kind: "actions",
    hidden: true,
    kicker: "How it works",
    title: "Three simple parts",
    actions: [
      {
        step: "People",
        verb: "Help",
        summary: "Talk, show a map on screen, give directions.",
        expanded:
          "AURA is the friendly face on the street. It answers questions in plain language, shows routes on its screen, and can walk with someone part of the way on approved paths. That means fewer people crowding the security desk for basic wayfinding—and a warmer first impression of the city.",
      },
      {
        step: "Fixes",
        verb: "Report",
        summary: "See a problem → staff review → send to maintenance.",
        expanded:
          "On every patrol, AURA watches for fixable issues—lights out, bins overflowing, damaged signs, rough pavement. It captures a photo and map pin, then opens a draft ticket. City staff confirm before any crew is dispatched, so reports are trusted and actionable.",
      },
      {
        step: "Feedback",
        verb: "Listen",
        summary: "Collect anonymous answers for a weekly summary.",
        expanded:
          "AURA asks short, optional questions while moving through the city—shuttle wait, event quality, what to build next. No names are stored. Answers roll up by zone into a simple weekly report so management hears from people where they actually live, not only from annual surveys.",
      },
    ],
  },
  {
    id: "pipeline",
    kind: "pipeline",
    hidden: true,
    kicker: "Behind the scenes",
    title: "Robot on site → city system → manager screen",
    pipeline: {
      inputs: [
        "Digital map of the city (towers, paths, rules)",
        "Event schedule and security contact",
        "Cameras and microphones on the robot",
      ],
      core: "AURA plans its route, talks to people, and sends updates to city operations",
      outputs: [
        "See where each robot is on a live city map",
        "Repair requests with photos",
        "Weekly feedback summary",
        "Log of help calls and events",
      ],
    },
  },
  {
    id: "users",
    kind: "table",
    hidden: true,
    kicker: "3 · Who wins",
    title: "Who benefits",
    table: {
      cols: ["Who", "What they get"],
      rows: [
        ["Residents & visitors", "Easy help without hunting for a security desk"],
        ["City developer / management", "Problems caught earlier; clearer picture of what people want"],
        ["Security", "Exact location when someone needs help"],
        ["Maintenance", "Clear jobs with photo proof"],
        ["Shops & event hosts", "More people find them during busy weekends"],
      ],
    },
  },
  {
    id: "unique",
    kind: "statement",
    hidden: true,
    kicker: "Why AURA",
    title: "Not delivery. Not a lobby screen. Not guards alone.",
    body: "Delivery bots carry packages. Lobby screens don't move. Guards can't guide everyone and log every pothole. AURA does both—help people and report what it sees—for your specific global city master plan.",
    bullets: [
      "Gets smarter over time with your city maps, vendors, and past repair history",
      "Goal: fix things before the complaint call",
    ],
  },
  {
    id: "swot",
    kind: "swot",
    kicker: "SWOT",
    title: "Strengths, weaknesses, opportunities, threats",
    body: "A straight look at what helps us—and what we need to watch in a pilot.",
    swot: {
      strengths: [
        "One robot does guiding, reporting, events, help, and feedback",
        "Built for your city's map and rules—not a generic chatbot",
        "Sold to the developer or city operator—clear payback on operations",
        "Friendly look fits the vision of a welcoming global city",
      ],
      weaknesses: [
        "Robots cost money to buy, maintain, and insure",
        "Some people may worry about cameras—we must explain clearly",
        "Sometimes it may flag the wrong issue; staff must approve repairs first",
        "Needs good maps, Wi‑Fi, and a link to security",
      ],
      opportunities: [
        "New global city and mixed-use developments across Asia and beyond",
        "Busy festival weekends and growing numbers of older residents",
        "Partner with existing security and maintenance companies",
        "Better feedback than once-a-year surveys",
      ],
      threats: [
        "Other robot companies adding basic Q&A",
        "Privacy rules and city boards saying no to cameras",
        "Management may say the app + guards are enough",
        "Rain, heat, vandalism, and outdoor safety concerns",
      ],
    },
  },
  {
    id: "impact",
    kind: "impact",
    hidden: true,
    kicker: "4 · Results we aim for",
    title: "Pilot targets",
    body: "Example: 142-hectare city phase—start with one robot, add more as districts open.",
    rows: [
      {
        label: "Directions",
        value: "Fewer calls to security for where to go",
        detail:
          "AURA handles wayfinding on the street—towers, cafés, shuttle stops, event gates—so visitors and new residents stop using the security desk as the default help line. In a pilot, we track direction-related calls before and after rollout and aim for a clear drop during busy weekends and move-in periods.",
      },
      {
        label: "Repairs",
        value: "Find problems sooner; every request has a photo",
        detail:
          "On patrol, AURA spots issues like broken lights and overflowing bins, then opens a repair request with a photo and map pin. Staff still approve before work goes out—but problems surface earlier, with evidence attached, instead of waiting for someone to complain.",
      },
      {
        label: "Events",
        value: "Guests happier with less extra staff walking around",
        detail:
          "During city festivals, AURA switches to event mode: show times, maps, restroom routes, and gate directions. Fewer roaming staff are needed per 1,000 guests because common questions are answered on the spot.",
      },
      {
        label: "Surveys",
        value: "More people answer short questions than long emails",
        detail:
          "Optional 30-second questions during patrol—anonymous and combined by zone—give management a weekly read on what people care about (parking, shuttle wait, events). The goal is higher participation than once-a-year email surveys, without tracking individuals.",
      },
    ],
  },
  {
    id: "feasibility",
    kind: "feasibility",
    hidden: true,
    kicker: "Safety & trust",
    title: "Built with limits people can accept",
    bullets: [
      "Staff must approve a repair ticket before work is sent out",
      "Feedback is optional and anonymous—not used to track individuals",
      "Help mode: stay, call security, wait—never replaces medics or police",
      "This demo uses a map simulation; real robots come in the pilot phase",
    ],
  },
  {
    id: "demo",
    kind: "demo",
    kicker: "Try it",
    title: "Watch AURA on the city map",
    body: "Pick a story, press Play, and see the robot move—directions, a broken light, help call, festival, or feedback.",
    bullets: [
      "/demo — moving map and five sample stories",
      "/control — manager view: repairs, feedback, help calls",
    ],
  },
  {
    id: "framework",
    kind: "framework",
    kicker: "In short",
    title: "The whole story",
    lines: [
      "Problem: Too many tools, not enough help on the street",
      "Solution: AURA—a robot that guides, reports, and listens",
      "Who wins: Residents, city management, security, maintenance, shops",
      "Result: A global city of the future that feels alive and cared for",
    ],
  },
  {
    id: "close",
    kind: "close",
    kicker: "Thank you",
    title: "A city that responds",
    lines: [
      "AURA: a roaming helper for the global city of the future",
      "/demo · /control",
      "Questions?",
    ],
  },
];

/** Slides shown in the pitch deck (hidden slides kept in `slides` for later) */
export const presentationSlides = slides.filter((s) => !s.hidden);
