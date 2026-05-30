import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, LayoutDashboard, Play } from "lucide-react";

import { presentationSlides, type Slide } from "@/data/slides";
import { CardExpandProvider, ExpandableCard, useCardExpand } from "@/components/expandable-card";

function SlideView({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case "cover":
      return (
        <div className="aura-slide aura-slide--cover">
          <div className="aura-cover__layout">
            <div className="aura-cover__copy">
              <p className="deck-kicker">{slide.kicker}</p>
              <h1>{slide.title}</h1>
              {slide.acronym && <p className="aura-acronym">{slide.acronym}</p>}
              <p className="aura-headline">{slide.headline}</p>
              <p className="aura-body">{slide.body}</p>
            </div>
            <figure className="aura-cover__figure">
              <img
                src="/c3po-example.jpg"
                alt="C-3PO, a gold protocol droid from Star Wars, shown as a friendly robot example"
                width={360}
                height={472}
                loading="eager"
              />
              <figcaption>Example reference — AURA is our own robot design</figcaption>
            </figure>
          </div>
        </div>
      );
    case "statement":
      if (slide.gridCards) {
        return (
          <div className="aura-slide aura-slide--problem">
            <p className="deck-kicker">{slide.kicker}</p>
            <h2>{slide.title}</h2>
            <p className="aura-body">{slide.body}</p>
            <div className="aura-problem-grid">
              {slide.gridCards.map((card) => (
                <ExpandableCard
                  key={card.label}
                  className="aura-problem-card"
                  payload={{
                    title: card.label,
                    hideTitle: true,
                    body: card.expanded,
                    variant: "wait",
                  }}
                >
                  <strong>{card.label}</strong>
                </ExpandableCard>
              ))}
            </div>
          </div>
        );
      }
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <p className="aura-body">{slide.body}</p>
          {slide.bullets && (
            <div className="aura-bullet-cards">
              {slide.bullets.map((b) => (
                <ExpandableCard
                  key={b}
                  className="aura-bullet-card"
                  payload={{
                    title: "Detail",
                    hideTitle: true,
                    body: b,
                    variant: "default",
                  }}
                >
                  <p>{b}</p>
                </ExpandableCard>
              ))}
            </div>
          )}
        </div>
      );
    case "solution":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <ExpandableCard
            className="aura-solution-card"
            payload={{
              title: slide.title,
              subtitle: slide.kicker,
              body: [slide.headline, slide.body].filter(Boolean).join("\n\n"),
              variant: "now",
            }}
          >
            <p className="aura-headline">{slide.headline}</p>
            <p className="aura-body">{slide.body}</p>
          </ExpandableCard>
        </div>
      );
    case "compare":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <div className="aura-compare">
            <ExpandableCard
              className="aura-compare__col aura-compare__col--wait"
              payload={{
                title: "Without AURA",
                subtitle: slide.title,
                bullets: slide.compare?.wait,
                variant: "wait",
              }}
            >
              <h3>Without AURA</h3>
              <ul className="aura-list">
                {slide.compare?.wait.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </ExpandableCard>
            <ExpandableCard
              className="aura-compare__col aura-compare__col--now"
              payload={{
                title: "With AURA",
                subtitle: slide.title,
                bullets: slide.compare?.now,
                variant: "now",
              }}
            >
              <h3>With AURA</h3>
              <ul className="aura-list">
                {slide.compare?.now.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </ExpandableCard>
          </div>
        </div>
      );
    case "features":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <div className="aura-feature-grid">
            {slide.features?.map((f) => (
              <ExpandableCard
                key={f.title}
                className="aura-feature-card"
                payload={{
                  title: f.title,
                  subtitle: slide.title,
                  body: f.expanded,
                  variant: "now",
                }}
              >
                <strong>{f.title}</strong>
                <p>{f.summary}</p>
              </ExpandableCard>
            ))}
          </div>
        </div>
      );
    case "actions":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <div className="aura-action-grid">
            {slide.actions?.map((a) => (
              <ExpandableCard
                key={a.step}
                className="aura-action-card"
                payload={{
                  title: a.verb,
                  subtitle: a.step,
                  body: a.expanded,
                  variant: "default",
                }}
              >
                <span className="aura-action-card__step">{a.step}</span>
                <strong>{a.verb}</strong>
                <p>{a.summary}</p>
              </ExpandableCard>
            ))}
          </div>
        </div>
      );
    case "pipeline":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <div className="aura-pipeline">
            <ExpandableCard
              className="aura-pipeline__box"
              payload={{
                title: "Inputs",
                subtitle: slide.title,
                bullets: slide.pipeline?.inputs,
                variant: "pipeline",
              }}
            >
              <h3>Inputs</h3>
              <ul>
                {slide.pipeline?.inputs.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </ExpandableCard>
            <ExpandableCard
              className="aura-pipeline__core"
              payload={{
                title: "Engine",
                subtitle: slide.title,
                body: slide.pipeline?.core,
                variant: "core",
              }}
            >
              <h3>Engine</h3>
              <p>{slide.pipeline?.core}</p>
            </ExpandableCard>
            <ExpandableCard
              className="aura-pipeline__box"
              payload={{
                title: "Outputs",
                subtitle: slide.title,
                bullets: slide.pipeline?.outputs,
                variant: "pipeline",
              }}
            >
              <h3>Outputs</h3>
              <ul>
                {slide.pipeline?.outputs.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </ExpandableCard>
          </div>
        </div>
      );
    case "table":
      return (
        <div className="aura-slide aura-slide--benefits">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <div className="aura-table-cards">
            {slide.table?.rows.map((row) => (
              <ExpandableCard
                key={row[0]}
                className="aura-table-card"
                payload={{
                  title: row[0]!,
                  subtitle: slide.title,
                  body: row[1],
                  variant: "default",
                }}
              >
                <strong>{row[0]}</strong>
                <p>{row[1]}</p>
              </ExpandableCard>
            ))}
          </div>
        </div>
      );
    case "swot": {
      const swot = slide.swot;
      if (!swot) return null;
      const quadrants = [
        { key: "S", label: "Strengths", items: swot.strengths, mod: "strength" as const },
        { key: "W", label: "Weaknesses", items: swot.weaknesses, mod: "weakness" as const },
        { key: "O", label: "Opportunities", items: swot.opportunities, mod: "opportunity" as const },
        { key: "T", label: "Threats", items: swot.threats, mod: "threat" as const },
      ];
      return (
        <div className="aura-slide aura-slide--swot">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          {slide.body && <p className="aura-body">{slide.body}</p>}
          <div className="aura-swot">
            {quadrants.map((q) => (
              <ExpandableCard
                key={q.key}
                className={`aura-swot__cell aura-swot__cell--${q.mod}`}
                payload={{
                  title: q.label,
                  subtitle: `${q.key} · ${q.label}`,
                  bullets: q.items,
                  hideTitle: true,
                  variant: q.mod,
                }}
              >
                <h3>
                  <span className="aura-swot__letter">{q.key}</span>
                  {q.label}
                </h3>
                <ul>
                  {q.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ExpandableCard>
            ))}
          </div>
        </div>
      );
    }
    case "impact":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <p className="aura-body">{slide.body}</p>
          <div className="kpi-sheet kpi-sheet--cards">
            {slide.rows?.map((r) => (
              <ExpandableCard
                key={r.label}
                className="kpi-sheet__card"
                payload={{
                  title: r.label,
                  subtitle: slide.title,
                  body: r.detail ?? r.value,
                  variant: "kpi",
                }}
              >
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </ExpandableCard>
            ))}
          </div>
        </div>
      );
    case "feasibility":
    case "demo":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <p className="aura-body">{slide.body}</p>
          {slide.bullets && (
            <div className="aura-bullet-cards">
              {slide.bullets.map((b) => (
                <ExpandableCard
                  key={b}
                  className="aura-bullet-card"
                  payload={{ title: slide.title, body: b, variant: "default" }}
                >
                  <p>{b}</p>
                </ExpandableCard>
              ))}
            </div>
          )}
          {slide.kind === "demo" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
              <Link to="/demo" className="deck-btn deck-btn--primary">
                <Play aria-hidden size={16} />
                Try the demo
              </Link>
              <Link to="/control" className="deck-btn">
                <LayoutDashboard aria-hidden size={16} />
                Manager view
              </Link>
            </div>
          )}
        </div>
      );
    case "framework":
    case "close":
      return (
        <div className="aura-slide">
          <p className="deck-kicker">{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <ol className="aura-close-lines">
            {slide.lines?.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      );
    default:
      return null;
  }
}

function PresentationInner() {
  const [index, setIndex] = useState(0);
  const { isOpen } = useCardExpand();
  const total = presentationSlides.length;
  const slide = presentationSlides[index]!;

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => Math.max(0, Math.min(total - 1, i + delta)));
    },
    [total],
  );

  useEffect(() => {
    if (isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
      if (e.key === "Home") setIndex(0);
      if (e.key === "End") setIndex(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total, isOpen]);

  return (
    <main className="aura-deck" aria-live="polite">
      <div className="aura-deck__toolbar">
        <span className="aura-deck__count">
          {index + 1} / {total} · {slide.kicker ?? slide.id}
        </span>
        <span className="aura-deck__hint">
          {isOpen ? "Esc to close" : "← → · click cards to expand"}
        </span>
        <div className="aura-deck__links">
          <Link to="/control" className="deck-btn">
            <LayoutDashboard aria-hidden size={16} />
            Manager view
          </Link>
          <Link to="/demo" className="deck-btn deck-btn--primary">
            <Play aria-hidden size={16} />
            Demo
          </Link>
        </div>
      </div>

      <div className="aura-deck__stage" id={`slide-${slide.id}`}>
        <SlideView slide={slide} />
      </div>

      <nav className="aura-deck__nav" aria-label="Slide navigation">
        <button
          type="button"
          className="deck-btn"
          disabled={index === 0}
          onClick={() => go(-1)}
          aria-label="Previous slide"
        >
          <ChevronLeft aria-hidden />
        </button>
        <div className="slide-rail">
          {presentationSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={i === index ? "is-active" : undefined}
              onClick={() => setIndex(i)}
              aria-current={i === index ? "true" : undefined}
              title={s.kicker}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="deck-btn deck-btn--primary"
          disabled={index === total - 1}
          onClick={() => go(1)}
          aria-label="Next slide"
        >
          <ChevronRight aria-hidden />
        </button>
      </nav>
    </main>
  );
}

export function Presentation() {
  return (
    <CardExpandProvider>
      <PresentationInner />
    </CardExpandProvider>
  );
}
