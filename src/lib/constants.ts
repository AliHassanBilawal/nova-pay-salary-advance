/**
 * Every number the salary-advance flow depends on lives here.
 *
 * Nothing downstream types a figure in by hand — fees, totals, day counts and
 * date strings are all derived from these constants. Change one value here and
 * every screen in every scenario follows.
 */

/** The three tiers a borrower can choose from, in PKR. */
export const AMOUNTS = [5_000, 10_000, 15_000] as const;

/** One-time fee, charged once on whatever is actually disbursed. Never interest. */
export const FEE_RATE = 0.03;

/**
 * The prototype is pinned to a fixed "today" so the day counts don't drift as
 * the demo sits open. 6 August 2026 is a Thursday, and it matches the date
 * headings in the Home screen's activity list.
 */
export const TODAY = new Date(2026, 7, 6);

/**
 * The single repayment date, shared by every screen in every scenario.
 * 3 September 2026 is a Thursday and lands exactly 28 days after TODAY.
 */
export const REPAYMENT_DATE = new Date(2026, 8, 3);

/** How overdue the borrower is in the "6 Days Late" scenario. */
export const DAYS_LATE = 6;

/** Days past the repayment date before an advance is recorded as a default. */
export const DEFAULT_AT_DAYS = 30;

/** Wallet balance shown on the Home screen. */
export const WALLET_BALANCE = 1_300;

/** Masked salary account shown under the balance. */
export const ACCOUNT_NUMBER = "NVP 0021••4471";

/** The date a declined-on-credit borrower may apply again. */
export const REAPPLY_DATE = new Date(2026, 9, 5);
