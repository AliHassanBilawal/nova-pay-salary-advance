import { Accordion } from "../components/Accordion";
import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { HeroCard } from "../components/HeroCard";
import { NeverDoCard } from "../components/NeverDoCard";
import { ScreenLayout } from "../components/ScreenLayout";
import { creditDecisionDisclosure } from "../data/disclosures";
import { reapplyDateLong } from "../lib/dates";

/**
 * Figma: 2 · Declined — credit history.
 *
 * The decline that cannot be fixed today. It says so, gives the date the
 * answer is re-checked, and explicitly does not offer a smaller, costlier loan
 * as a consolation.
 */
export function DeclinedCreditScreen({
  openPanel,
  onTogglePanel,
  onBackToWallet,
  onCreditReport,
  onBack,
}: {
  openPanel: string | null;
  onTogglePanel: (id: string) => void;
  onBackToWallet: () => void;
  onCreditReport: () => void;
  onBack: () => void;
}) {
  return (
    <ScreenLayout
      title="Salary Advance"
      onBack={onBack}
      night={
        <HeroCard
          eyebrow="Our answer today"
          headline="We can’t offer you an advance"
          headlineSize="title"
          body="This is based on your credit bureau record and repayment history — not on your income, and not on anything you did in the app today. We won’t pretend there’s a quick fix."
        />
      }
      bottomBar={
        <BottomBar>
          <Button onClick={onBackToWallet}>Back to wallet</Button>
          <Button variant="secondary" onClick={onCreditReport}>
            How to get your credit report
          </Button>
        </BottomBar>
      }
    >
      <Callout>
        You can apply again from {reapplyDateLong}. We re-check automatically.
        If the answer changes you’ll get one message — we won’t chase you.
      </Callout>

      <Accordion
        title={creditDecisionDisclosure.title}
        lead={creditDecisionDisclosure.lead}
        paragraphs={creditDecisionDisclosure.paragraphs}
        open={openPanel === creditDecisionDisclosure.id}
        onToggle={() => onTogglePanel(creditDecisionDisclosure.id)}
      />

      <NeverDoCard
        promises={[
          "We’ll never share this decision with anyone.",
          "We’ll never offer you a smaller, costlier loan instead.",
        ]}
      />
    </ScreenLayout>
  );
}
