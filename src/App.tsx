import { ScenariosChip } from "./components/ScenariosChip";
import { AboutYourLimitScreen } from "./screens/AboutYourLimitScreen";
import { AdvanceSentScreen } from "./screens/AdvanceSentScreen";
import { BeforeYouAcceptScreen } from "./screens/BeforeYouAcceptScreen";
import { ChooseAmountScreen } from "./screens/ChooseAmountScreen";
import { ComponentGallery } from "./screens/ComponentGallery";
import { DeclinedCreditScreen } from "./screens/DeclinedCreditScreen";
import { DeclinedIncomeScreen } from "./screens/DeclinedIncomeScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { LateRepaymentScreen } from "./screens/LateRepaymentScreen";
import { OfferReducedScreen } from "./screens/OfferReducedScreen";
import { ScenarioPicker } from "./screens/ScenarioPicker";
import { useFlow } from "./lib/useFlow";

/**
 * One app, six scenarios.
 *
 * All this file does is hold the current position (in useFlow) and say which
 * screen renders for it. The screens themselves know nothing about scenarios —
 * they take numbers and callbacks, which is why the same four screens serve
 * Full Offer, Over Their Limit and Haircut.
 */
export function App() {
  const flow = useFlow();
  const { scenario, route, goToScreen, back, exitToPicker } = flow;

  // The component gallery is a review aid, not one of the six scenarios, so it
  // sits outside the scenario routing on its own hash.
  if (window.location.hash === "#/gallery") {
    return <ComponentGallery onExit={exitToPicker} />;
  }

  if (!scenario) {
    return (
      <div className={`screen-motion--${flow.direction}`}>
        <ScenarioPicker onPick={flow.openScenario} />
      </div>
    );
  }

  const goHome = () => goToScreen("home");

  /** What actually gets disbursed — reduced in the haircut scenario. */
  const disbursed = scenario.approvedAmount ?? flow.amount;

  const screen = (() => {
    switch (route.screen) {
      case "home":
        return (
          <HomeScreen
            scenario={scenario}
            onOpenAdvance={() => goToScreen(scenario.advanceScreen)}
          />
        );

      case "choose-amount":
        return (
          <ChooseAmountScreen
            limit={scenario.limit}
            amount={flow.amount}
            onSelectAmount={flow.setAmount}
            onLockedTier={() => goToScreen("about-limit")}
            onContinue={() => goToScreen("before-you-accept")}
            onBack={back}
          />
        );

      case "about-limit":
        return (
          <AboutYourLimitScreen
            limit={scenario.limit}
            onContinue={() => goToScreen("before-you-accept")}
            onSeeOffer={back}
            onBack={back}
          />
        );

      case "before-you-accept":
        return (
          <BeforeYouAcceptScreen
            amount={flow.amount}
            openPanel={flow.openPanel}
            onTogglePanel={flow.togglePanel}
            onAccept={() =>
              goToScreen(
                // The haircut lands between accepting and the money arriving.
                scenario.approvedAmount ? "offer-reduced" : "advance-sent",
              )
            }
            onBack={back}
          />
        );

      case "offer-reduced":
        return (
          <OfferReducedScreen
            requested={flow.amount}
            approved={scenario.approvedAmount ?? flow.amount}
            onAccept={() => goToScreen("advance-sent")}
            onCancel={goHome}
            onBack={back}
          />
        );

      case "advance-sent":
        return (
          <AdvanceSentScreen
            amount={disbursed}
            onBackToWallet={goHome}
            onBack={back}
          />
        );

      case "declined-income":
        return (
          <DeclinedIncomeScreen
            onAddPayslip={goHome}
            onNotNow={goHome}
            onBack={back}
          />
        );

      case "declined-credit":
        return (
          <DeclinedCreditScreen
            openPanel={flow.openPanel}
            onTogglePanel={flow.togglePanel}
            onBackToWallet={goHome}
            onCreditReport={goHome}
            onBack={back}
          />
        );

      case "late-repayment":
        return (
          <LateRepaymentScreen
            principal={scenario.outstandingPrincipal ?? 0}
            openPanel={flow.openPanel}
            onTogglePanel={flow.togglePanel}
            onPayNow={goHome}
            onPayPart={goHome}
            onBack={back}
          />
        );
    }
  })();

  return (
    <>
      {/* Keying on the screen replays the enter animation on every change.
          The chip stays outside so it does not animate with the screen. */}
      <div key={route.screen} className={`screen-motion--${flow.direction}`}>
        {screen}
      </div>
      <ScenariosChip onClick={exitToPicker} />
    </>
  );
}
