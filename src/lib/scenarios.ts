/**
 * The six scenarios from the Figma Screens page, one entry each.
 *
 * A scenario is just configuration: what the borrower's limit is, which screen
 * the Home promo leads to, and whether the offer gets cut at the last step.
 * The screens themselves are shared — none of them branches on scenario id.
 */

export type ScenarioId =
  | "full-offer"
  | "over-limit"
  | "haircut"
  | "declined-income"
  | "declined-credit"
  | "late";

export type ScreenId =
  | "home"
  | "choose-amount"
  | "about-limit"
  | "before-you-accept"
  | "offer-reduced"
  | "advance-sent"
  | "declined-income"
  | "declined-credit"
  | "late-repayment";

export type Scenario = {
  id: ScenarioId;
  /** Section name in Figma. */
  title: string;
  /** One line for the picker. */
  blurb: string;
  /** The screens this scenario can reach, in flow order. */
  screens: ScreenId[];
  /** Where the Home screen's Salary Advance card leads. */
  advanceScreen: ScreenId;
  /** Highest tier this borrower is approved for. Tiers above it are locked. */
  limit: number;
  /** Tier selected when Choose amount first opens. */
  defaultAmount: number;
  /**
   * Only the haircut scenario sets this: the amount actually approved at the
   * final step, which is lower than the amount the borrower asked for. The fee
   * is then recomputed on this number, not on the request.
   */
  approvedAmount?: number;
  /** Only the late scenario sets this: the principal still outstanding. */
  outstandingPrincipal?: number;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "full-offer",
    title: "Full Offer",
    blurb:
      "Approved for the full PKR 15,000. All three tiers open, straight through to the money landing.",
    screens: ["home", "choose-amount", "before-you-accept", "advance-sent"],
    advanceScreen: "choose-amount",
    limit: 15_000,
    defaultAmount: 15_000,
  },
  {
    id: "over-limit",
    title: "Over Their Limit",
    blurb:
      "Limit is PKR 10,000, so the top tier is locked. The locked tier still says why, and what opens it.",
    screens: [
      "home",
      "choose-amount",
      "about-limit",
      "before-you-accept",
      "advance-sent",
    ],
    advanceScreen: "choose-amount",
    limit: 10_000,
    defaultAmount: 10_000,
  },
  {
    id: "haircut",
    title: "Haircut",
    blurb:
      "Asks for PKR 10,000 and is approved for PKR 5,000 at the last step. The fee recalculates on what is actually sent.",
    screens: [
      "home",
      "choose-amount",
      "before-you-accept",
      "offer-reduced",
      "advance-sent",
    ],
    advanceScreen: "choose-amount",
    limit: 10_000,
    defaultAmount: 10_000,
    approvedAmount: 5_000,
  },
  {
    id: "declined-income",
    title: "Declined — Income",
    blurb:
      "No regular salary visible in the account. Declined, with the one thing that fixes it.",
    screens: ["home", "declined-income"],
    advanceScreen: "declined-income",
    limit: 0,
    defaultAmount: 0,
  },
  {
    id: "declined-credit",
    title: "Declined — Credit",
    blurb:
      "Declined on credit bureau record. No smaller, costlier loan offered instead.",
    screens: ["home", "declined-credit"],
    advanceScreen: "declined-credit",
    limit: 0,
    defaultAmount: 0,
  },
  {
    id: "late",
    title: "6 Days Late",
    blurb:
      "Repayment is six days overdue. No late fee, no interest — the amount owed has not moved.",
    screens: ["home", "late-repayment"],
    advanceScreen: "late-repayment",
    limit: 0,
    defaultAmount: 0,
    outstandingPrincipal: 10_000,
  },
];

export function getScenario(id: ScenarioId): Scenario {
  const scenario = SCENARIOS.find((s) => s.id === id);
  if (!scenario) throw new Error(`Unknown scenario: ${id}`);
  return scenario;
}

export function isScenarioId(value: string): value is ScenarioId {
  return SCENARIOS.some((s) => s.id === value);
}
