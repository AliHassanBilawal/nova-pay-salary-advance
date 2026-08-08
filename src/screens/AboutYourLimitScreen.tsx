import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { Card } from "../components/Card";
import { HeroCard } from "../components/HeroCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { AMOUNTS } from "../lib/constants";
import { repaymentDateShort } from "../lib/dates";
import { formatPKR, totalFor } from "../lib/money";
import "./AboutYourLimitScreen.css";

/**
 * Figma: About your limit.
 *
 * Where the locked tier leads. A dead end that says what opens it — and the
 * caution says plainly that borrowing more will not fix the underlying problem.
 */
export function AboutYourLimitScreen({
  limit,
  onContinue,
  onSeeOffer,
  onBack,
}: {
  limit: number;
  onContinue: () => void;
  onSeeOffer: () => void;
  onBack: () => void;
}) {
  /** The tier immediately above the borrower's limit — the one they tapped. */
  const nextTier = AMOUNTS.find((tier) => tier > limit) ?? limit;

  return (
    <ScreenLayout
      title="About your limit"
      onBack={onBack}
      night={
        <HeroCard
          eyebrow="The honest answer"
          headline={`${formatPKR(limit)} is the most we can lend you today`}
          headlineSize="title"
          body="Not because of anything you did — it’s the ceiling your salary history supports. There is no way to raise it right now, including by asking us."
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onContinue}>
            Continue with {formatPKR(limit)}
          </Button>
          <Button variant="secondary" onClick={onSeeOffer}>
            See your offer
          </Button>
        </BottomBar>
      }
    >
      <Card tone="panel" className="about-limit__card">
        <h2 className="about-limit__title type-semibold-18">
          How {formatPKR(nextTier)} opens
        </h2>
        <p className="about-limit__body type-medium-14">
          Take an advance now — any amount, {formatPKR(AMOUNTS[0])} or{" "}
          {formatPKR(limit)}. Repay it in full on your payday. Your limit moves
          to {formatPKR(nextTier)}, usually within a day.
        </p>
      </Card>

      <Callout tone="caution">
        If {formatPKR(limit)} doesn’t actually solve what you need it for,
        taking it won’t fix the problem — and you’ll still owe{" "}
        {formatPKR(totalFor(limit))} on {repaymentDateShort}. It’s fine to close
        this and come back.
      </Callout>
    </ScreenLayout>
  );
}
