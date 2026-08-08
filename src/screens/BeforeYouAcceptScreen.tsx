import { Accordion } from "../components/Accordion";
import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { CostCard } from "../components/CostCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { acceptanceDisclosures } from "../data/disclosures";
import {
  daysUntilRepayment,
  repaymentDateLong,
  repaymentDateShort,
} from "../lib/dates";
import { feeFor, feeRateLabel, formatPKR, totalFor } from "../lib/money";

/**
 * Figma: 2 · Before you accept (and its "— full scroll" frame, which is this
 * screen with every accordion open).
 *
 * Every figure comes from the selected amount. The accordions are the
 * disclosures — answers live on the decision screen, not behind a terms link.
 */
export function BeforeYouAcceptScreen({
  amount,
  openPanel,
  onTogglePanel,
  onAccept,
  onBack,
}: {
  amount: number;
  openPanel: string | null;
  onTogglePanel: (id: string) => void;
  onAccept: () => void;
  onBack: () => void;
}) {
  const fee = feeFor(amount);
  const total = totalFor(amount);

  return (
    <ScreenLayout
      title="Before You Accept"
      onBack={onBack}
      sheetTone="muted"
      sheetTop="112px"
      bottomBar={
        <BottomBar
          summaryLabel={`You repay on ${repaymentDateShort}`}
          summaryValue={formatPKR(total)}
        >
          <Button onClick={onAccept}>
            Accept — send me {formatPKR(amount)}
          </Button>
        </BottomBar>
      }
    >
      <CostCard
        title="You will repay"
        amount={formatPKR(total)}
        caption={`You will repay in one payment on ${repaymentDateLong} — ${daysUntilRepayment} days from today`}
        specs={[
          { label: "Sent to your wallet today", value: formatPKR(amount) },
          { label: `One-time fee (${feeRateLabel()})`, value: formatPKR(fee) },
          { label: "Total to repay", value: formatPKR(total) },
          { label: "Repayment date", value: repaymentDateShort },
        ]}
      />

      <Callout>
        {formatPKR(fee)} is the entire cost. No monthly interest, no processing
        charge, and nothing is added if you’re late.
      </Callout>

      {acceptanceDisclosures(amount).map((disclosure) => (
        <Accordion
          key={disclosure.id}
          title={disclosure.title}
          lead={disclosure.lead}
          paragraphs={disclosure.paragraphs}
          open={openPanel === disclosure.id}
          onToggle={() => onTogglePanel(disclosure.id)}
        />
      ))}
    </ScreenLayout>
  );
}
