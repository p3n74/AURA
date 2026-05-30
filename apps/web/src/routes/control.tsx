import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Play, Radio } from "lucide-react";

import { AuraMapDemo } from "@/components/aura-map-demo";
import { ESTATE } from "@/data/aura-estate";
import { scenarios } from "@/data/aura-scenarios";

export const Route = createFileRoute("/control")({
  component: ControlPage,
});

function ControlPage() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0]!.id);

  const stats = useMemo(
    () => ({
      units: 1,
      openTickets: 3,
      pulseResponses: 128,
      assistsToday: 2,
    }),
    [],
  );

  return (
    <main className="aura-demo">
      <header className="aura-demo__header">
        <div>
          <p className="deck-kicker">Manager screen</p>
          <h1>AURA dashboard</h1>
          <p className="aura-body" style={{ marginTop: "0.5rem" }}>
            {ESTATE.name} — repairs, help calls, and resident feedback in one place
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          <Link to="/demo" className="deck-btn deck-btn--primary">
            <Play aria-hidden size={16} />
            Full demo
          </Link>
          <Link to="/" className="deck-btn">
            Pitch deck
          </Link>
        </div>
      </header>

      <div className="aura-control-grid">
        <div className="aura-stat">
          <strong>{stats.units}</strong>
          <span>Robot on duty</span>
        </div>
        <div className="aura-stat">
          <strong>{stats.openTickets}</strong>
          <span>Repairs waiting for approval</span>
        </div>
        <div className="aura-stat">
          <strong>{stats.pulseResponses}</strong>
          <span>Survey answers this week</span>
        </div>
        <div className="aura-stat">
          <strong>{stats.assistsToday}</strong>
          <span>Help calls today</span>
        </div>
      </div>

      <div className="aura-demo__tabs">
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className={activeScenario === sc.id ? "is-active" : undefined}
            onClick={() => setActiveScenario(sc.id)}
          >
            <Radio size={16} aria-hidden />
            {sc.label}
          </button>
        ))}
      </div>

      <AuraMapDemo scenarioId={activeScenario} compact />

      <div className="aura-demo__layout">
        <section className="aura-panel">
          <h2 style={{ fontFamily: "var(--font-display)", margin: 0 }}>Repairs</h2>
          <div className="aura-ticket">
            <b>M-2041</b>
            <span>Streetlight 12 — no light</span>
            <span style={{ fontSize: "0.75rem" }}>Medium · waiting for approval</span>
          </div>
          <div className="aura-ticket" style={{ opacity: 0.7 }}>
            <b>M-2038</b>
            <span>Trash overflow · Plaza Gate path</span>
            <span style={{ fontSize: "0.75rem" }}>Low · crew sent</span>
          </div>
        </section>
        <section className="aura-panel">
          <h2 style={{ fontFamily: "var(--font-display)", margin: 0 }}>Resident feedback</h2>
          <p style={{ fontSize: "0.85rem", margin: 0 }}>Shuttle wait time</p>
          <div className="aura-pulse-bar">
            <span style={{ width: "62%" }} />
          </div>
          <p style={{ fontSize: "0.85rem", margin: "1rem 0 0.35rem" }}>Event satisfaction</p>
          <div className="aura-pulse-bar">
            <span style={{ width: "78%" }} />
          </div>
          <p className="aura-body" style={{ fontSize: "0.8rem", marginTop: "1rem" }}>
            Most talked about: parking, then shuttle, then playground
          </p>
        </section>
      </div>
    </main>
  );
}
