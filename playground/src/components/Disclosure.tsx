import { type ReactNode, useId, useState } from "react";
import "./Disclosure.css";

interface DisclosureProps {
  title: string;
  children: ReactNode;
}

/*
 * Disclosure widget following WAI-ARIA Authoring Practices.
 *
 * - Uses a <button> with aria-expanded and aria-controls
 * - Content region has role="region" and is referenced via aria-labelledby
 * - Keyboard: Enter / Space to toggle
 */
export function Disclosure({ title, children }: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const buttonId = useId();
  const regionId = useId();

  return (
    <div className="disclosure">
      <button
        type="button"
        className="disclosure-button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="disclosure-indicator" aria-hidden="true">
          {open ? "\u25BE" : "\u25B8"}
        </span>
        <span>{title}</span>
      </button>
      <div
        id={regionId}
        role="region"
        aria-labelledby={buttonId}
        className="disclosure-panel"
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}

