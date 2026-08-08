import type { ReactNode } from "react";
import "./Card.css";

/**
 * Figma: Card (22:3) and Panel (22:6), consolidated.
 *
 * Figma ships these as two components whose only difference is a two-step
 * border shade nobody can see — its own documentation says "two components,
 * one job, consolidate before build". This is that consolidation: one Card
 * with a `tone`, where `panel` is the lighter-bordered variant.
 *
 * `raised` is the 25px ambient shadow used on the cost card and the sent card.
 */
export function Card({
  children,
  tone = "card",
  raised = false,
  className,
}: {
  children: ReactNode;
  tone?: "card" | "panel";
  raised?: boolean;
  className?: string;
}) {
  return (
    <div
      className={[
        "card",
        `card--${tone}`,
        raised && "card--raised",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
