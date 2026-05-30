import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";

import { AuraMapDemo } from "@/components/aura-map-demo";
import { ESTATE } from "@/data/aura-estate";
import { scenarios } from "@/data/aura-scenarios";

export const Route = createFileRoute("/demo")({
  component: DemoPage,
});

function DemoPage() {
  return (
    <main className="aura-demo">
      <header className="aura-demo__header">
        <div>
          <p className="deck-kicker">{ESTATE.name}</p>
          <h1>See AURA on the map</h1>
          <p className="aura-body" style={{ marginTop: "0.5rem" }}>
            {ESTATE.phase} · {ESTATE.units}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          <Link to="/control" className="deck-btn">
            <LayoutDashboard aria-hidden size={16} />
            Manager view
          </Link>
          <Link to="/" className="deck-btn deck-btn--primary">
            Back to pitch
          </Link>
        </div>
      </header>

      <p className="aura-banner">
        Demo map only · staff approve repairs · surveys stay anonymous
      </p>

      <AuraMapDemo autoPlay={false} />

      <section className="aura-panel">
        <h2 style={{ fontFamily: "var(--font-display)", margin: 0 }}>Five stories to try</h2>
        <p className="aura-body" style={{ fontSize: "0.9rem" }}>
          Pick a button above the map, then press Play.
        </p>
        <ul className="aura-list">
          {scenarios.map((sc) => (
            <li key={sc.id}>
              <strong>{sc.label}</strong> — {sc.description}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
