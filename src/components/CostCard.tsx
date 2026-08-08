import { Card } from "./Card";
import { SpecRow } from "./SpecRow";
import "./CostCard.css";

/**
 * The cost breakdown card. It is the same object on three screens — Before you
 * accept, Offer reduced, and the late repayment screen — so it is one
 * component: a heading, the headline figure, a caption, then the rows.
 */

export type Spec = {
  label: string;
  value: string;
  emphasis?: "default" | "brand";
};

export function CostCard({
  title,
  amount,
  caption,
  specs,
  /** Accent colour on the heading, used on the overdue screen. */
  titleTone = "default",
}: {
  title: string;
  amount: string;
  caption: string;
  specs: Spec[];
  titleTone?: "default" | "caution";
}) {
  return (
    <Card raised className="cost-card">
      <p className={`cost-card__title cost-card__title--${titleTone} type-semibold-16`}>
        {title}
      </p>
      <p className="cost-card__amount type-bold-36">{amount}</p>
      <p className="cost-card__caption type-medium-14">{caption}</p>
      <span className="cost-card__divider" />
      <div className="cost-card__specs">
        {specs.map((spec) => (
          <SpecRow
            key={spec.label}
            label={spec.label}
            value={spec.value}
            emphasis={spec.emphasis}
          />
        ))}
      </div>
    </Card>
  );
}
