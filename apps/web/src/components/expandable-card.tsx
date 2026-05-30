import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { Maximize2, X } from "lucide-react";

export type CardExpandPayload = {
  title: string;
  subtitle?: string;
  body?: string;
  bullets?: string[];
  /** Hide modal H1 when the card already shows the same heading (e.g. SWOT quadrants) */
  hideTitle?: boolean;
  variant?:
    | "default"
    | "wait"
    | "now"
    | "strength"
    | "weakness"
    | "opportunity"
    | "threat"
    | "pipeline"
    | "core"
    | "kpi";
};

type CardExpandContextValue = {
  open: (payload: CardExpandPayload) => void;
  close: () => void;
  isOpen: boolean;
};

const CardExpandContext = createContext<CardExpandContextValue | null>(null);

export function useCardExpand() {
  const ctx = useContext(CardExpandContext);
  if (!ctx) {
    throw new Error("useCardExpand must be used within CardExpandProvider");
  }
  return ctx;
}

export function CardExpandProvider({ children }: { children: ReactNode }) {
  const [payload, setPayload] = useState<CardExpandPayload | null>(null);
  const titleId = useId();

  const close = useCallback(() => setPayload(null), []);
  const open = useCallback((p: CardExpandPayload) => setPayload(p), []);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    };
    window.addEventListener("keydown", onKey, true);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = "";
    };
  }, [payload, close]);

  return (
    <CardExpandContext.Provider
      value={{ open, close, isOpen: payload !== null }}
    >
      {children}
      {payload && (
        <div
          className="deck-card-modal"
          role="presentation"
          onClick={close}
        >
          <div
            className={`deck-card-modal__dialog deck-card-modal__dialog--${payload.variant ?? "default"}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="deck-card-modal__close"
              onClick={close}
              aria-label="Close"
            >
              <X size={22} aria-hidden />
            </button>
            {payload.subtitle && (
              <p
                className={
                  payload.hideTitle
                    ? "deck-card-modal__heading deck-card-modal__heading--solo"
                    : "deck-kicker deck-card-modal__kicker"
                }
                id={payload.hideTitle ? titleId : undefined}
              >
                {payload.subtitle}
              </p>
            )}
            {!payload.hideTitle && (
              <h2 className="deck-card-modal__title" id={titleId}>
                {payload.title}
              </h2>
            )}
            {payload.body && (
              <p
                className={
                  payload.hideTitle && !payload.subtitle
                    ? "deck-card-modal__body deck-card-modal__body--solo"
                    : "deck-card-modal__body"
                }
                id={payload.hideTitle && !payload.subtitle ? titleId : undefined}
              >
                {payload.body.split("\n\n").map((para, i) => (
                  <span key={i}>
                    {i > 0 && (
                      <>
                        <br />
                        <br />
                      </>
                    )}
                    {para}
                  </span>
                ))}
              </p>
            )}
            {payload.bullets && payload.bullets.length > 0 && (
              <ul className="deck-card-modal__list">
                {payload.bullets.map((item, i) => (
                  <li
                    key={item}
                    style={{ animationDelay: `${0.06 + i * 0.07}s` }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <p className="deck-card-modal__hint">Press Esc or click outside to close</p>
          </div>
        </div>
      )}
    </CardExpandContext.Provider>
  );
}

type ExpandableCardProps = {
  payload: CardExpandPayload;
  className?: string;
  children: ReactNode;
};

export function ExpandableCard({ payload, className, children }: ExpandableCardProps) {
  const { open } = useCardExpand();

  return (
    <button
      type="button"
      className={["deck-expandable-card", className].filter(Boolean).join(" ")}
      onClick={() => open(payload)}
      aria-haspopup="dialog"
    >
      <span className="deck-expandable-card__zoom" aria-hidden>
        <Maximize2 size={14} />
      </span>
      {children}
    </button>
  );
}
