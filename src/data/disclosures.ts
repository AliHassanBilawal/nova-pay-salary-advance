import { repaymentDateShort } from "../lib/dates";
import { feeFor, formatPKR, totalFor } from "../lib/money";

/**
 * The long-form copy behind the accordions.
 *
 * It is a function of the amount rather than a constant, because every figure
 * inside it — the frozen total, the unchanging fee — has to move when the
 * borrower picks a different tier.
 *
 * NOTE: the leads and paragraphs here are transcribed from the Figma frames.
 * Two accordions in the file are drawn collapsed and have no expanded state
 * ("If today isn't possible" on the overdue screen, "What goes into this
 * decision" on the credit decline). Their copy is marked below and listed in
 * the README — it is written to match the voice, not lifted from the design.
 */

export type Disclosure = {
  id: string;
  title: string;
  lead: string;
  paragraphs: string[];
};

/** The three disclosures on Before you accept. */
export function acceptanceDisclosures(amount: number): Disclosure[] {
  const total = formatPKR(totalFor(amount));
  const fee = formatPKR(feeFor(amount));

  return [
    {
      id: "cannot-repay",
      title: "If you can’t repay on time",
      lead: `Short version: you’ll still owe ${total}. Not one rupee more.`,
      paragraphs: [
        `The amount is frozen at ${total}. Late days add no fees and no interest.`,
        "We message you, and you can tell us a date that works. We contact you and nobody else — not your family, references, or employer.",
        "At 30 days it’s recorded as a default and reported to the credit bureau, which affects borrowing anywhere in Pakistan. We warn you clearly before that day, twice.",
      ],
    },
    {
      id: "how-collected",
      title: "How repayment is collected",
      lead: `Automatically from your wallet on ${repaymentDateShort}.`,
      paragraphs: [
        `On ${repaymentDateShort} we take ${total} from your NovaPay balance. If the balance is short, we take what’s there and leave the rest — we won’t retry your account repeatedly.`,
        `You can repay early any day. The fee stays ${fee} either way — no reward for early, no penalty for using the full term.`,
      ],
    },
    {
      id: "never-do",
      title: "What we’ll never do",
      lead: "We never ask for your contacts or call your family.",
      paragraphs: [
        "We’ll never take any money before you tap accept.",
        "We’ll never ask for access to your contacts, photos, or messages.",
        "We’ll never contact your family, employer, or references — not even if you’re late.",
        "We’ll never add a fee, charge, or interest that isn’t shown on this screen.",
      ],
    },
  ];
}

/** Overdue screen. Expanded copy authored — the Figma frame shows it collapsed. */
export function latePaymentDisclosure(total: string): Disclosure {
  return {
    id: "today-not-possible",
    title: "If today isn’t possible",
    lead: "Tell us a date that works and we will hold to it.",
    paragraphs: [
      `The amount stays ${total} whichever date you choose. Nothing is added for the wait.`,
      "Reply to our message with a date before day 30 and we will not attempt collection again until then.",
      "We contact you and nobody else. No agent will visit, and your employer will not hear from us.",
    ],
  };
}

/** Credit decline. Expanded copy authored — the Figma frame shows it collapsed. */
export const creditDecisionDisclosure: Disclosure = {
  id: "what-goes-into-decision",
  title: "What goes into this decision",
  lead: "Your credit bureau record and how past borrowing was repaid.",
  paragraphs: [
    "We read your bureau file: existing loans, and whether past repayments were made on time.",
    "We do not look at your income for this decision, and nothing you did in the app today counts against you.",
    "We re-check automatically. You do not need to reapply, and asking us again will not change today’s answer.",
  ],
};
