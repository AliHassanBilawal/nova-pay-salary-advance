import { FEE_RATE } from "./constants";

/**
 * The whole cost model, in three functions.
 *
 * The fee is charged once, on the amount that is actually disbursed. That last
 * word is what makes the haircut scenario work: when the approved amount drops
 * from 10,000 to 5,000, the fee is recomputed on 5,000 — a borrower is never
 * charged for money they did not receive.
 */

/** One-time fee on a disbursed amount. 5,000 → 150 · 10,000 → 300 · 15,000 → 450 */
export function feeFor(amount: number): number {
  return Math.round(amount * FEE_RATE);
}

/** What the borrower repays: the amount plus its single fee, and nothing else. */
export function totalFor(amount: number): number {
  return amount + feeFor(amount);
}

/** The fee rate as the design writes it — "3%". */
export function feeRateLabel(): string {
  return `${FEE_RATE * 100}%`;
}

/** "PKR 15,450" — the grouped format used on every screen. */
export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-US")}`;
}
