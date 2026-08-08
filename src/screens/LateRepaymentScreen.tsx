import { Accordion } from "../components/Accordion";
import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { CostCard } from "../components/CostCard";
import { NeverDoCard } from "../components/NeverDoCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { latePaymentDisclosure } from "../data/disclosures";
import { DAYS_LATE, DEFAULT_AT_DAYS } from "../lib/constants";
import { daysUntilDefault, repaymentDateShort } from "../lib/dates";
import { formatPKR, totalFor } from "../lib/money";

/**
 * Figma: Repayment 6 days late.
 *
 * The screen the whole product is arguing for. Late fees and extra interest
 * are literally zero, and the total is the same `totalFor(principal)` the
 * acceptance screen showed — not a stored number that happens to match. If
 * anything were ever added, this screen could not be written this way.
 */
export function LateRepaymentScreen({
  principal,
  openPanel,
  onTogglePanel,
  onPayNow,
  onPayPart,
  onBack,
}: {
  principal: number;
  openPanel: string | null;
  onTogglePanel: (id: string) => void;
  onPayNow: () => void;
  onPayPart: () => void;
  onBack: () => void;
}) {
  const owed = formatPKR(totalFor(principal));
  const disclosure = latePaymentDisclosure(owed);

  return (
    <ScreenLayout
      title="Your advance"
      onBack={onBack}
      sheetTop="112px"
      bottomBar={
        <BottomBar>
          <Button onClick={onPayNow}>Pay {owed} now</Button>
          <Button variant="secondary" onClick={onPayPart}>
            Pay part of it
          </Button>
        </BottomBar>
      }
    >
      <CostCard
        title={`You owe (${DAYS_LATE} days late)`}
        titleTone="caution"
        amount={owed}
        caption={`Was due ${repaymentDateShort} · ${daysUntilDefault} days before this is recorded as a default`}
        specs={[
          // Nothing is added when a borrower is late. These are zero by
          // construction, not by a value someone typed.
          { label: "Late fees added", value: formatPKR(0) },
          { label: "Extra interest", value: formatPKR(0) },
          { label: "Total, unchanged", value: owed },
          { label: "Repayment date", value: repaymentDateShort },
        ]}
      />

      <Callout tone="caution">
        What actually happens now? On day {DEFAULT_AT_DAYS} this becomes a
        default and goes to the credit bureau, which affects borrowing anywhere
        in Pakistan for years. That’s the real consequence — the amount itself
        will not grow.
      </Callout>

      <Accordion
        title={disclosure.title}
        lead={disclosure.lead}
        paragraphs={disclosure.paragraphs}
        open={openPanel === disclosure.id}
        onToggle={() => onTogglePanel(disclosure.id)}
      />

      <NeverDoCard
        promises={[
          "No collection agent will visit you.",
          "We’ll never contact your family, employer, or references — not even now.",
          "We’ll never ask for your contacts, photos, or messages.",
        ]}
      />
    </ScreenLayout>
  );
}
