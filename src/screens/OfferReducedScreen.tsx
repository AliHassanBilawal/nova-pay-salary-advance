import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { CostCard } from "../components/CostCard";
import { HeroCard } from "../components/HeroCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { repaymentDateLong, repaymentDateShort } from "../lib/dates";
import { feeFor, feeRateLabel, formatPKR, totalFor } from "../lib/money";

/**
 * Figma: 2 · Offer reduced (haircut).
 *
 * The borrower asked for `requested` and is approved for `approved`. Every
 * figure below is computed from `approved` — the fee is 3% of what is actually
 * sent, so a borrower is never charged for money they did not receive.
 */
export function OfferReducedScreen({
  requested,
  approved,
  onAccept,
  onCancel,
  onBack,
}: {
  requested: number;
  approved: number;
  onAccept: () => void;
  onCancel: () => void;
  onBack: () => void;
}) {
  const fee = feeFor(approved);
  const total = totalFor(approved);

  return (
    <ScreenLayout
      title="Salary Advance"
      onBack={onBack}
      night={
        <HeroCard
          eyebrow="Checked just now"
          headline={`We can send ${formatPKR(approved)}, Not ${formatPKR(requested)}`}
          headlineSize="title"
          body={`Your last two salary credits were smaller and later than usual, so we’ve lowered this advance to an amount we’re confident you can repay on ${repaymentDateShort}. Your limit hasn’t changed — this is about this one advance.`}
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onAccept}>Accept {formatPKR(approved)}</Button>
          <Button variant="secondary" onClick={onCancel}>
            No thanks — cancel this request
          </Button>
        </BottomBar>
      }
    >
      <CostCard
        title="Revised — you would repay"
        amount={formatPKR(total)}
        caption={`in one payment on ${repaymentDateLong}`}
        specs={[
          { label: "Sent to your wallet today", value: formatPKR(approved) },
          { label: `One-time fee (${feeRateLabel()})`, value: formatPKR(fee) },
          { label: "Total to repay", value: formatPKR(total) },
          { label: "Repayment date", value: repaymentDateShort },
        ]}
      />

      <Callout>
        The fee dropped with the amount — you’re not paying for the{" "}
        {formatPKR(requested)} you asked for.
      </Callout>
    </ScreenLayout>
  );
}
