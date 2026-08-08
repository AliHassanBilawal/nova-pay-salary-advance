import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { ScreenLayout } from "../components/ScreenLayout";
import { SentHeroCard } from "../components/SentHeroCard";
import { SpecRow } from "../components/SpecRow";
import { daysUntilRepayment, repaymentDateShort } from "../lib/dates";
import { feeFor, feeRateLabel, formatPKR, totalFor } from "../lib/money";
import "./AdvanceSentScreen.css";

/**
 * Figma: 3 · Advance sent.
 *
 * `amount` is what was actually disbursed — in the haircut scenario that is
 * the reduced figure, and the fee and total follow it, not the request.
 */
export function AdvanceSentScreen({
  amount,
  onBackToWallet,
  onBack,
}: {
  amount: number;
  onBackToWallet: () => void;
  onBack: () => void;
}) {
  const total = totalFor(amount);

  return (
    <ScreenLayout
      title="Advance Sent"
      onBack={onBack}
      night={
        <SentHeroCard
          amount={formatPKR(amount)}
          caption="Sent just now, available immediately"
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onBackToWallet}>
            Repay early — total stays {formatPKR(total)}
          </Button>
          <Button variant="secondary" onClick={onBackToWallet}>
            Back to wallet
          </Button>
        </BottomBar>
      }
    >
      <div className="advance-sent__specs">
        <SpecRow
          label="You now owe"
          value={formatPKR(total)}
          emphasis="brand"
        />
        <SpecRow
          label={`Fee, already included (${feeRateLabel()})`}
          value={formatPKR(feeFor(amount))}
        />
        <SpecRow
          label="Days until repayment"
          value={String(daysUntilRepayment)}
        />
        <SpecRow label="Repayment date" value={repaymentDateShort} />
      </div>

      <span className="advance-sent__divider" />

      <Callout tone="caution" showIcon={false}>
        This card stays on your home screen until it’s repaid. You won’t have to
        go looking for it.
      </Callout>
    </ScreenLayout>
  );
}
