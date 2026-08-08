import "./SpecRow.css";

/**
 * Figma: SpecRow (55:62) — Emphasis = Default / Brand.
 *
 * Label / value line for cost breakdowns. Brand emphasis pulls out the one
 * number that matters, so a four-line breakdown still has a single focal
 * point. Only ever use it once per breakdown — Figma's own note.
 */
export function SpecRow({
  label,
  value,
  emphasis = "default",
}: {
  label: string;
  value: string;
  emphasis?: "default" | "brand";
}) {
  return (
    <div className={`spec-row spec-row--${emphasis}`}>
      <span className="spec-row__label type-medium-14">{label}</span>
      <span className="spec-row__value type-semibold-14">{value}</span>
    </div>
  );
}
