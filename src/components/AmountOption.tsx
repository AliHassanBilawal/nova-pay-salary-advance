import { Badge } from "./Badge";
import { Icon } from "./Icon";
import { feeFor, formatPKR, totalFor } from "../lib/money";
import "./AmountOption.css";

/**
 * Figma: AmountOption (54:87) — State = Default / Selected / Unavailable.
 *
 * The tier picker. Selected repeats the choice in brand colour on a
 * brand-tinted surface, so the commitment is unmistakable. Unavailable keeps
 * the amount visible rather than hiding it, greys it, swaps the radio for a
 * Badge, and puts the reason where the cost normally goes — with a footer
 * strip saying what unlocks it. A dead end always says what opens it.
 *
 * The cost line is derived, never passed in: change FEE_RATE and every tier
 * relabels itself.
 */

type AmountOptionProps = {
  amount: number;
  selected: boolean;
  /** Above the borrower's limit — shown, but not choosable. */
  locked?: boolean;
  /** Why it is locked. Replaces the cost line. */
  lockedReason?: string;
  /** What unlocks it. Renders the footer strip. */
  lockedFooter?: string;
  onSelect: () => void;
};

export function AmountOption({
  amount,
  selected,
  locked = false,
  lockedReason,
  lockedFooter,
  onSelect,
}: AmountOptionProps) {
  const costLine = `${formatPKR(feeFor(amount))} fee · Repay ${formatPKR(totalFor(amount))}`;

  return (
    <div className="amount-option">
      <button
        type="button"
        className={[
          "amount-option__card",
          selected && "amount-option__card--selected",
          locked && "amount-option__card--locked",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={onSelect}
        // Locked tiers stay focusable and tappable — they lead to the
        // explanation screen — so aria-disabled, not disabled.
        aria-disabled={locked}
        aria-pressed={locked ? undefined : selected}
      >
        <span className="amount-option__text">
          <span className="amount-option__amount type-semibold-18">
            {formatPKR(amount)}
          </span>
          <span className="amount-option__cost type-medium-14">
            {locked ? lockedReason : costLine}
          </span>
        </span>

        {locked ? (
          <Badge>UNAVAILABLE</Badge>
        ) : (
          <span className="amount-option__radio" />
        )}
      </button>

      {locked && lockedFooter ? (
        <span className="amount-option__footer">
          <span className="amount-option__footer-text type-medium-12">
            {lockedFooter}
          </span>
          <Icon name="chevron-right" />
        </span>
      ) : null}
    </div>
  );
}
