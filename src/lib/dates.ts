import {
  DAYS_LATE,
  DEFAULT_AT_DAYS,
  REAPPLY_DATE,
  REPAYMENT_DATE,
  TODAY,
} from "./constants";

/**
 * Every date string and day count on every screen, derived from the two date
 * constants. No screen formats a date itself.
 */

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function format(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-GB", options).format(date);
}

/** Whole days between two dates. Both are local midnight, so this is exact. */
function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
}

/** "Thursday 3 September" — the long form used in body copy. */
export const repaymentDateLong = format(REPAYMENT_DATE, {
  weekday: "long",
  day: "numeric",
  month: "long",
});

/**
 * "Thu 3 Sep" — the short form used in spec rows and bottom bars.
 *
 * Assembled from parts rather than formatted straight: en-GB abbreviates
 * September as "Sept" in current ICU, and the design says "Sep". Taking the
 * first three letters of the month keeps every month three letters, as drawn.
 */
export const repaymentDateShort = (() => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
  }).formatToParts(REPAYMENT_DATE);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return `${part("weekday")} ${part("day")} ${part("month").slice(0, 3)}`;
})();

/** 28 — days from today until repayment is taken. */
export const daysUntilRepayment = daysBetween(TODAY, REPAYMENT_DATE);

/** 24 — days a late borrower still has before this is recorded as a default. */
export const daysUntilDefault = DEFAULT_AT_DAYS - DAYS_LATE;

/** "5 October" — when a credit-declined borrower can apply again. */
export const reapplyDateLong = format(REAPPLY_DATE, {
  day: "numeric",
  month: "long",
});
