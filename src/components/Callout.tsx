import type { ReactNode } from "react";
import { Icon } from "./Icon";
import "./Callout.css";

/**
 * Figma: Callout (55:79) — Tone = Info / Caution.
 *
 * The boxed message for things a lending product has to say out loud. Info
 * (brand tint) states the true cost. Caution (accent tint) sets an expectation
 * about what happens next. The icon can be switched off when the words are
 * enough.
 */
export function Callout({
  tone = "info",
  children,
  showIcon = true,
}: {
  tone?: "info" | "caution";
  children: ReactNode;
  showIcon?: boolean;
}) {
  return (
    <div className={`callout callout--${tone}`}>
      {showIcon ? (
        <span className="callout__icon">
          <Icon name="info" />
        </span>
      ) : null}
      <p className="callout__text type-medium-12">{children}</p>
    </div>
  );
}
