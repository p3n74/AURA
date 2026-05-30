export type StepKind = "guide" | "maintenance" | "assist" | "event" | "pulse" | "patrol";

export type DemoStep = {
  atMs: number;
  position: { x: number; y: number };
  kind: StepKind;
  headline: string;
  detail: string;
  ticket?: { id: string; label: string; severity: "low" | "medium" | "high" };
  pulse?: { theme: string; score: number };
  alert?: { label: string; status: "active" | "resolved" };
};

export type Scenario = {
  id: string;
  label: string;
  description: string;
  steps: DemoStep[];
};

const s = (
  atMs: number,
  x: number,
  y: number,
  kind: StepKind,
  headline: string,
  detail: string,
  extra?: Partial<Pick<DemoStep, "ticket" | "pulse" | "alert">>,
): DemoStep => ({
  atMs,
  position: { x, y },
  kind,
  headline,
  detail,
  ...extra,
});

export const scenarios: Scenario[] = [
  {
    id: "guide",
    label: "Directions",
    description: "A guest asks for a café, then walks to Tower C",
    steps: [
      s(0, 88, 78, "patrol", "On patrol", "Robot 1 · loop from Plaza Gate"),
      s(1200, 82, 24, "guide", "Guest asks", '"Where is a café with seats?"'),
      s(2800, 82, 24, "guide", "Shows the way", "Walk through Lifestyle District · about 4 minutes"),
      s(4500, 18, 72, "guide", "Arrived", "Guest reaches Tower C lobby"),
    ],
  },
  {
    id: "maintenance",
    label: "Broken light",
    description: "Robot spots a dead streetlight and opens a repair ticket",
    steps: [
      s(0, 58, 42, "patrol", "Night patrol", "Checking lights along the path"),
      s(1500, 62, 52, "maintenance", "Problem found", "Streetlight 12 is not working"),
      s(3200, 62, 52, "maintenance", "Repair ticket opened", "Photo and map pin saved · medium priority", {
        ticket: { id: "M-2041", label: "Streetlight 12 — no light", severity: "medium" },
      }),
      s(5000, 62, 52, "maintenance", "Waiting for staff", "Office must approve before electrician is sent"),
    ],
  },
  {
    id: "assist",
    label: "Someone needs help",
    description: "Resident presses help; security meets them",
    steps: [
      s(0, 52, 38, "patrol", "In the park", "Quiet afternoon route"),
      s(1400, 52, 38, "assist", "Help button pressed", "Robot stays calm and nearby"),
      s(3000, 52, 38, "assist", "Security called", "Office sees robot location on the map", {
        alert: { label: "Help · Park bench 7", status: "active" },
      }),
      s(4800, 52, 38, "assist", "Guard arrived", "Handed over safely · noted in the log", {
        alert: { label: "Help · Park bench 7", status: "resolved" },
      }),
    ],
  },
  {
    id: "event",
    label: "Festival night",
    description: "Answers questions during a concert weekend",
    steps: [
      s(0, 48, 28, "event", "Event mode on", "Summer Lights Festival"),
      s(1600, 48, 28, "event", "Show time", '"When does the main act start?" → 8:30 PM'),
      s(3400, 72, 55, "event", "Restrooms", "Send guests to Gate 2 · shorter line"),
      s(5200, 48, 28, "event", "Local promo", "Mention rooftop dining — 15% off tonight"),
    ],
  },
  {
    id: "pulse",
    label: "Quick survey",
    description: "Anonymous feedback from residents",
    steps: [
      s(0, 38, 72, "patrol", "Residential area", "Ready to ask optional questions"),
      s(1800, 38, 72, "pulse", "One question", '"How was the shuttle wait this week?"'),
      s(3600, 38, 72, "pulse", "Answer saved", "No name · South Towers area", {
        pulse: { theme: "Shuttle wait time", score: 62 },
      }),
      s(5400, 55, 68, "pulse", "This week's themes", "Most mentioned: parking, then shuttle, then playground", {
        pulse: { theme: "Top topics this week", score: 78 },
      }),
    ],
  },
];

export const scenarioById = (id: string) => scenarios.find((sc) => sc.id === id) ?? scenarios[0]!;

export const totalDurationMs = (scenario: Scenario) =>
  Math.max(...scenario.steps.map((st) => st.atMs)) + 1200;
