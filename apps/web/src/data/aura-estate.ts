/** Simulated global city district for demo visualization */

export const ESTATE = {
  name: "Horizon Global City",
  phase: "Phase 2 · 142 ha · city of the future",
  units: "4,200 homes · malls · parks · civic core",
} as const;

export type Zone = {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "residential" | "park" | "retail" | "club" | "gate";
};

export const zones: Zone[] = [
  { id: "north-res", label: "North District", x: 4, y: 6, w: 28, h: 22, kind: "residential" },
  { id: "park", label: "Central Park", x: 36, y: 8, w: 28, h: 26, kind: "park" },
  { id: "mall", label: "Lifestyle District", x: 68, y: 10, w: 28, h: 30, kind: "retail" },
  { id: "south-res", label: "South Towers", x: 6, y: 58, w: 32, h: 34, kind: "residential" },
  { id: "club", label: "Civic Hub", x: 44, y: 62, w: 22, h: 24, kind: "club" },
  { id: "gate-a", label: "Plaza Gate", x: 78, y: 68, w: 18, h: 20, kind: "gate" },
];

export type Poi = {
  id: string;
  label: string;
  x: number;
  y: number;
  icon: "cafe" | "building" | "stage" | "bench" | "light";
};

export const pois: Poi[] = [
  { id: "cafe", label: "Harbor Café", x: 82, y: 22, icon: "cafe" },
  { id: "bld-c", label: "Tower C", x: 18, y: 72, icon: "building" },
  { id: "stage", label: "Amphitheater", x: 48, y: 20, icon: "stage" },
  { id: "bench", label: "Park Bench 7", x: 52, y: 38, icon: "bench" },
  { id: "light-12", label: "Light Post 12", x: 62, y: 52, icon: "light" },
];

/** Patrol loop (viewBox 0–100) */
export const patrolPath: { x: number; y: number }[] = [
  { x: 88, y: 78 },
  { x: 72, y: 55 },
  { x: 58, y: 42 },
  { x: 48, y: 28 },
  { x: 30, y: 35 },
  { x: 22, y: 55 },
  { x: 38, y: 72 },
  { x: 55, y: 68 },
  { x: 75, y: 62 },
  { x: 88, y: 78 },
];
