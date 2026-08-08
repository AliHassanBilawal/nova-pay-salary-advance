import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { HeroCard } from "../components/HeroCard";
import { NeverDoCard } from "../components/NeverDoCard";
import { ScreenLayout } from "../components/ScreenLayout";

/**
 * Figma: 2 · Declined — income unverified.
 *
 * A decline that names the cause, says it is not about credit history, and
 * gives the one action that changes the answer.
 */
export function DeclinedIncomeScreen({
  onAddPayslip,
  onNotNow,
  onBack,
}: {
  onAddPayslip: () => void;
  onNotNow: () => void;
  onBack: () => void;
}) {
  return (
    <ScreenLayout
      title="Salary Advance"
      onBack={onBack}
      night={
        <HeroCard
          eyebrow="The honest answer"
          headline="We couldn’t confirm your salary"
          headlineSize="title"
          body="We only offer an advance when we can see regular salary arriving. Your NovaPay account doesn’t show it yet — most likely because your employer pays into a different bank. This is not about your credit history."
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onAddPayslip}>Add a payslip or statement</Button>
          <Button variant="secondary" onClick={onNotNow}>
            Not now
          </Button>
        </BottomBar>
      }
    >
      <Callout>
        One thing fixes this. Share three months of bank statements, or a recent
        payslip. We check within a day and tell you either way.
      </Callout>

      <NeverDoCard
        promises={[
          "We’ll never restrict your wallet because of this.",
          "We’ll never keep or sell the statement you share with us.",
          "We’ll never ask for your contacts, photos, or messages.",
        ]}
      />
    </ScreenLayout>
  );
}
