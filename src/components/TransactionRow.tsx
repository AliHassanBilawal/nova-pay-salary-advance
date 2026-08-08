import { Icon, type IconName } from "./Icon";
import { formatPKR } from "../lib/money";
import type { Transaction } from "../data/activity";
import "./TransactionRow.css";

/**
 * Figma: TransactionRow (44:77) — Type = Bill / Out / In.
 *
 * Type drives all three signals at once: Bill takes the brand tint, Out the
 * accent tint, In the success tint — and only In renders its amount in the
 * success colour. The +/− sign is always present, so colour is never carrying
 * the meaning alone.
 */

const TILE_ICON: Record<Transaction["type"], IconName> = {
  bill: "card",
  out: "arrow-up-right",
  in: "arrow-down-left",
};

export function TransactionRow({
  transaction,
  showDivider,
}: {
  transaction: Transaction;
  showDivider: boolean;
}) {
  const { title, time, amount, type } = transaction;
  const sign = amount < 0 ? "–" : "+";

  return (
    <div className="transaction-row">
      <div className="transaction-row__row">
        <span className={`transaction-row__tile transaction-row__tile--${type}`}>
          <Icon name={TILE_ICON[type]} />
        </span>
        <span className="transaction-row__text">
          <span className="transaction-row__title type-semibold-14">
            {title}
          </span>
          <span className="transaction-row__time type-medium-14">{time}</span>
        </span>
        <span
          className={`transaction-row__amount type-semibold-14${
            type === "in" ? " transaction-row__amount--in" : ""
          }`}
        >
          {sign} {formatPKR(Math.abs(amount))}
        </span>
      </div>
      {showDivider ? <span className="transaction-row__divider" /> : null}
    </div>
  );
}
