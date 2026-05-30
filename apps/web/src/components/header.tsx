import { Link } from "@tanstack/react-router";

import { ModeToggle } from "./mode-toggle";

export default function Header() {
  return (
    <header className="deck-nav">
      <Link className="deck-wordmark" to="/">
        <span>AURA</span> · Global city of the future
      </Link>
      <div className="deck-nav__actions">
        <Link className="deck-nav__cta" to="/demo">
          Demo
        </Link>
        <Link className="deck-nav__cta" to="/control">
          Manager view
        </Link>
        <ModeToggle />
      </div>
    </header>
  );
}
