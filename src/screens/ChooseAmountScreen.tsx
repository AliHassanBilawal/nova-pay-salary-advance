import { AmountOption } from "../components/AmountOption";
import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { HeroCard } from "../components/HeroCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { AMOUNTS } from "../lib/constants";
import { repaymentDateLong } from "../lib/dates";
import { formatPKR } from "../lib/money";
import "./ChooseAmountScreen.css";

/**
 * Figma: 1 · Choose amount.
 *
 * Every tier is rendered. A tier above the borrower's limit is not removed —
 * it is greyed, badged, given its reason, and made tappable through to the
 * screen that explains what opens it.
 */
export function ChooseAmountScreen({
  limit,
  amount,
  onSelectAmount,
  onLockedTier,
  onContinue,
  onBack,
}: {
  limit: number;
  amount: number;
  onSelectAmount: (amount: number) => void;
  onLockedTier: () => void;
  onContinue: () => void;
  onBack: () => void;
}) {
  return (
    <ScreenLayout
      title="Salary Advance"
      onBack={onBack}
      night={
        <HeroCard
          eyebrow="Your limit today"
          headline={formatPKR(limit)}
          body="Set by your salary history with NovaPay. It rises as you repay on time."
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onContinue}>See what this costs</Button>
        </BottomBar>
      }
    >
      <div className="choose-amount__intro">
        <h2 className="choose-amount__title type-semibold-18">
          How much do you need?
        </h2>
        <p className="choose-amount__subtitle type-medium-14">
          Every amount below is repaid in one payment on {repaymentDateLong}
        </p>
      </div>

      <div className="choose-amount__options">
        {AMOUNTS.map((tier) => {
          const locked = tier > limit;
          return (
            <AmountOption
              key={tier}
              amount={tier}
              selected={!locked && tier === amount}
              locked={locked}
              lockedReason="Exceeds your limit"
              lockedFooter="Opens after you repay one advance on time"
              onSelect={() => (locked ? onLockedTier() : onSelectAmount(tier))}
            />
          );
        })}
      </div>
    </ScreenLayout>
  );
}
