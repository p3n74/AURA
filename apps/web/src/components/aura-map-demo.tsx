import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

import { ESTATE, pois, zones } from "@/data/aura-estate";
import {
  scenarioById,
  scenarios,
  totalDurationMs,
  type DemoStep,
  type Scenario,
} from "@/data/aura-scenarios";

function pathD(points: { x: number; y: number }[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
}

function routePoints(steps: DemoStep[]) {
  return steps.map((step) => step.position);
}

function uniqueStops(steps: DemoStep[]) {
  const seen = new Set<string>();
  return steps.filter((step) => {
    const key = `${step.position.x}-${step.position.y}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function interpolatePosition(
  steps: DemoStep[],
  elapsed: number,
): { x: number; y: number } {
  const sorted = [...steps].sort((a, b) => a.atMs - b.atMs);
  if (sorted.length === 0) return { x: 50, y: 50 };
  if (elapsed <= sorted[0]!.atMs) return sorted[0]!.position;

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i]!;
    const b = sorted[i + 1]!;
    if (elapsed >= a.atMs && elapsed <= b.atMs) {
      const t = (elapsed - a.atMs) / (b.atMs - a.atMs);
      return {
        x: a.position.x + (b.position.x - a.position.x) * t,
        y: a.position.y + (b.position.y - a.position.y) * t,
      };
    }
  }
  return sorted[sorted.length - 1]!.position;
}

function activeStep(steps: DemoStep[], elapsed: number): DemoStep {
  const sorted = [...steps].sort((a, b) => a.atMs - b.atMs);
  let current = sorted[0]!;
  for (const step of sorted) {
    if (step.atMs <= elapsed) current = step;
  }
  return current;
}

function guardPosition(elapsed: number, assistCallMs: number, arrivalMs: number) {
  const start = { x: 84, y: 78 };
  const end = { x: 52, y: 38 };
  if (elapsed <= assistCallMs) return start;
  if (elapsed >= arrivalMs) return end;
  const t = (elapsed - assistCallMs) / (arrivalMs - assistCallMs);
  return {
    x: start.x + (end.x - start.x) * t,
    y: start.y + (end.y - start.y) * t,
  };
}

type AuraMapDemoProps = {
  scenarioId?: string;
  autoPlay?: boolean;
  compact?: boolean;
};

export function AuraMapDemo({
  scenarioId: controlledId,
  autoPlay = false,
  compact = false,
}: AuraMapDemoProps) {
  const [scenarioId, setScenarioId] = useState(controlledId ?? scenarios[0]!.id);
  const [playing, setPlaying] = useState(autoPlay);
  const [elapsed, setElapsed] = useState(0);
  const [feed, setFeed] = useState<DemoStep[]>([]);
  const seenRef = useRef<Set<number>>(new Set());

  const scenario: Scenario = useMemo(
    () => scenarioById(controlledId ?? scenarioId),
    [controlledId, scenarioId],
  );
  const duration = totalDurationMs(scenario);

  useEffect(() => {
    if (controlledId) setScenarioId(controlledId);
  }, [controlledId]);

  useEffect(() => {
    seenRef.current = new Set();
    setFeed([]);
    setElapsed(0);
  }, [scenario.id]);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now() - elapsed;
    let frame = 0;
    const tick = (now: number) => {
      const t = now - start;
      if (t >= duration) {
        setElapsed(duration);
        setPlaying(false);
        return;
      }
      setElapsed(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration, scenario.id]);

  useEffect(() => {
    for (const step of scenario.steps) {
      if (step.atMs <= elapsed && !seenRef.current.has(step.atMs)) {
        seenRef.current.add(step.atMs);
        setFeed((prev) => [...prev.slice(-6), step]);
      }
    }
  }, [elapsed, scenario.steps]);

  const pos = interpolatePosition(scenario.steps, elapsed);
  const step = activeStep(scenario.steps, elapsed);
  const progress = Math.min(100, (elapsed / duration) * 100);
  const route = routePoints(scenario.steps);
  const stops = uniqueStops(scenario.steps);
  const start = route[0];
  const end = route[route.length - 1];
  const assistStep = scenario.id === "assist" ? scenario.steps[1] : undefined;
  const assistCallMs = scenario.id === "assist" ? 3000 : 0;
  const assistArrivalMs = scenario.id === "assist" ? 4800 : 0;
  const showHelpPing = Boolean(assistStep && elapsed >= assistStep.atMs);
  const showGuard = scenario.id === "assist" && elapsed >= assistCallMs;
  const guardPos = guardPosition(elapsed, assistCallMs, assistArrivalMs);
  const maintenanceStep = scenario.id === "maintenance" ? scenario.steps[1] : undefined;
  const showMaintenancePing = Boolean(maintenanceStep && elapsed >= maintenanceStep.atMs);

  const latestTicket = [...feed].reverse().find((f) => f.ticket)?.ticket;
  const latestPulse = [...feed].reverse().find((f) => f.pulse)?.pulse;
  const latestAlert = [...feed].reverse().find((f) => f.alert)?.alert;

  return (
    <div className="aura-panel" style={{ gap: compact ? "0.75rem" : undefined }}>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexWrap: "wrap",
          gap: "0.75rem",
          justifyContent: "space-between",
        }}
      >
        <div>
          <span className="aura-live-badge">{playing ? "Playing" : "Paused"}</span>
          <p className="deck-kicker" style={{ marginTop: "0.35rem" }}>
            {ESTATE.name} · {ESTATE.phase}
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className="deck-btn deck-btn--primary"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            className="deck-btn"
            onClick={() => {
              setPlaying(false);
              setElapsed(0);
              seenRef.current = new Set();
              setFeed([]);
            }}
            aria-label="Reset"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {!controlledId && (
        <div className="aura-scenario-pills" role="tablist" aria-label="Scenarios">
          {scenarios.map((sc) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={sc.id === scenario.id}
              className={sc.id === scenario.id ? "is-active" : undefined}
              onClick={() => {
                setScenarioId(sc.id);
                setPlaying(false);
              }}
            >
              {sc.label}
            </button>
          ))}
        </div>
      )}

      <div className="aura-demo__layout">
        <div>
          <div className="aura-map-wrap" aria-label="Global city patrol map">
            <svg viewBox="0 0 100 100" role="img" aria-hidden>
              <defs>
                <linearGradient id="aura-grid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
                <filter id="aura-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1.4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect width="100" height="100" fill="url(#aura-grid)" />
              <g className="aura-map-roads">
                <path d="M12 42 H88" />
                <path d="M22 14 V88" />
                <path d="M52 12 V88" />
                <path d="M82 12 V88" />
                <path d="M10 72 H92" />
                <path d="M34 36 C44 46 58 48 70 58" />
              </g>
              {zones.map((z) => (
                <g key={z.id}>
                  <rect
                    className={`aura-map-zone aura-map-zone--${z.kind}`}
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    rx={2}
                  />
                  <text
                    x={z.x + z.w / 2}
                    y={z.y + z.h / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="3.2"
                    fill="currentColor"
                    opacity={0.55}
                  >
                    {z.label}
                  </text>
                </g>
              ))}
              <path className="aura-map-route-shadow" d={pathD(route)} />
              <path className="aura-map-route" d={pathD(route)} />
              {start && (
                <g className="aura-map-endpoint">
                  <circle cx={start.x} cy={start.y} r={2.1} />
                  <text x={start.x} y={start.y - 3.2} textAnchor="middle">
                    Start
                  </text>
                </g>
              )}
              {end && (
                <g className="aura-map-endpoint aura-map-endpoint--end">
                  <circle cx={end.x} cy={end.y} r={2.1} />
                  <text x={end.x} y={end.y - 3.2} textAnchor="middle">
                    End
                  </text>
                </g>
              )}
              {stops.slice(1, -1).map((stop, i) => (
                <g key={`${stop.atMs}-${stop.headline}`} className={`aura-map-stop aura-map-stop--${stop.kind}`}>
                  <circle cx={stop.position.x} cy={stop.position.y} r={1.75} />
                  <text x={stop.position.x + 3} y={stop.position.y - 2}>
                    {i + 1}
                  </text>
                </g>
              ))}
              {pois.map((p) => (
                <g key={p.id} className={`aura-map-poi aura-map-poi--${p.icon}`}>
                  <circle cx={p.x} cy={p.y} r={1.25} />
                  <text x={p.x + 2.5} y={p.y + 1}>
                    {p.label}
                  </text>
                </g>
              ))}
              {showHelpPing && assistStep && (
                <g className="aura-help-ping">
                  <circle
                    className="aura-help-ping__outer"
                    cx={assistStep.position.x}
                    cy={assistStep.position.y}
                    r={5}
                  />
                  <circle
                    className="aura-help-ping__middle"
                    cx={assistStep.position.x}
                    cy={assistStep.position.y}
                    r={3.2}
                  />
                  <circle
                    className="aura-help-ping__core"
                    cx={assistStep.position.x}
                    cy={assistStep.position.y}
                    r={1.4}
                  />
                  <text x={assistStep.position.x + 4} y={assistStep.position.y + 5}>
                    HELP CALLED
                  </text>
                </g>
              )}
              {showMaintenancePing && maintenanceStep && (
                <g className="aura-maintenance-ping">
                  <circle
                    className="aura-maintenance-ping__outer"
                    cx={maintenanceStep.position.x}
                    cy={maintenanceStep.position.y}
                    r={4.5}
                  />
                  <circle
                    className="aura-maintenance-ping__middle"
                    cx={maintenanceStep.position.x}
                    cy={maintenanceStep.position.y}
                    r={2.9}
                  />
                  <circle
                    className="aura-maintenance-ping__core"
                    cx={maintenanceStep.position.x}
                    cy={maintenanceStep.position.y}
                    r={1.3}
                  />
                  <text x={maintenanceStep.position.x + 4} y={maintenanceStep.position.y + 4.5}>
                    BROKEN LIGHT
                  </text>
                </g>
              )}
              {showGuard && (
                <g className="aura-guard-marker">
                  <path
                    className="aura-guard-route"
                    d={`M84 78 L${assistStep?.position.x ?? 52} ${assistStep?.position.y ?? 38}`}
                  />
                  <circle cx={guardPos.x} cy={guardPos.y} r={2.1} />
                  <text x={guardPos.x + 3.4} y={guardPos.y + 1}>
                    Guard
                  </text>
                </g>
              )}
              <g className="aura-robot" filter="url(#aura-soft-glow)">
                <circle className="aura-robot-ring" cx={pos.x} cy={pos.y} r={3.5} />
                <circle className="aura-robot-dot" cx={pos.x} cy={pos.y} r={2.2} />
                <text x={pos.x + 4} y={pos.y - 3}>
                  AURA
                </text>
              </g>
            </svg>
            <div className="aura-map-legend" aria-hidden>
              <span><i className="aura-map-legend__route" /> Selected route</span>
              <span><i className="aura-map-legend__stop" /> Story stop</span>
              <span><i className="aura-map-legend__robot" /> AURA now</span>
            </div>
          </div>
          <div
            style={{
              background: "var(--color-paper-3)",
              borderRadius: "0.75rem",
              marginTop: "0.75rem",
              padding: "0.75rem 1rem",
            }}
          >
            <div
              style={{
                background: "var(--color-rule)",
                borderRadius: 999,
                height: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  background: "var(--color-accent)",
                  height: "100%",
                  width: `${progress}%`,
                  transition: "width 0.1s linear",
                }}
              />
            </div>
            <p style={{ fontSize: "0.85rem", margin: "0.5rem 0 0" }}>
              <strong>{step.headline}</strong> — {step.detail}
            </p>
          </div>
        </div>

        {!compact && (
          <aside className="aura-panel" style={{ alignSelf: "start" }}>
            <h3 style={{ fontFamily: "var(--font-display)", margin: 0 }}>What&apos;s happening</h3>
            <p className="aura-body" style={{ fontSize: "0.85rem" }}>
              {scenario.description}
            </p>
            <div className="aura-feed">
              {feed.length === 0 && (
                <p style={{ color: "var(--color-muted)", fontSize: "0.85rem", margin: 0 }}>
                  Press Play to start…
                </p>
              )}
              {feed.map((item) => (
                <div
                  key={`${item.atMs}-${item.headline}`}
                  className={`aura-feed__item aura-feed__item--${item.kind}`}
                >
                  <strong>{item.headline}</strong>
                  <span style={{ display: "block", color: "var(--color-muted)" }}>
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>

            {latestTicket && (
              <div className="aura-ticket">
                <b>Ticket {latestTicket.id}</b>
                <span>{latestTicket.label}</span>
                <span style={{ color: "var(--color-warn)", fontSize: "0.75rem" }}>
                  {latestTicket.severity} · waiting for staff approval
                </span>
              </div>
            )}

            {latestAlert && (
              <div
                className="aura-ticket"
                style={{
                  borderColor:
                    latestAlert.status === "active" ? "var(--color-risk)" : "var(--color-ok)",
                  background:
                    latestAlert.status === "active"
                      ? "color-mix(in oklch, var(--color-risk) 12%, transparent)"
                      : "color-mix(in oklch, var(--color-ok) 12%, transparent)",
                }}
              >
                <b>Security</b>
                <span>{latestAlert.label}</span>
                <span style={{ fontSize: "0.75rem" }}>{latestAlert.status}</span>
              </div>
            )}

            {latestPulse && (
              <div>
                <p style={{ fontSize: "0.85rem", margin: "0 0 0.35rem" }}>
                  Feedback · {latestPulse.theme}
                </p>
                <div className="aura-pulse-bar">
                  <span style={{ width: `${latestPulse.score}%` }} />
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
