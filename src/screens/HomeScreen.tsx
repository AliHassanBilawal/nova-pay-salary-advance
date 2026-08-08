import { ActionButton } from "../components/ActionButton";
import { Avatar } from "../components/Avatar";
import { PromoCard } from "../components/PromoCard";
import { StatusBar } from "../components/StatusBar";
import { TransactionRow } from "../components/TransactionRow";
import { ACTIVITY } from "../data/activity";
import { ACCOUNT_NUMBER, DAYS_LATE, WALLET_BALANCE } from "../lib/constants";
import { formatPKR, totalFor } from "../lib/money";
import type { Scenario } from "../lib/scenarios";
import "./HomeScreen.css";

/**
 * The wallet home screen. Identical across five scenarios; on the overdue one
 * the borrow promo is replaced by the outstanding advance, because offering a
 * new advance to someone already six days late would be the wrong screen.
 * That substitution is in the Figma file (frame 98:6760), not an addition.
 */
export function HomeScreen({
  scenario,
  onOpenAdvance,
}: {
  scenario: Scenario;
  onOpenAdvance: () => void;
}) {
  const overdue = scenario.outstandingPrincipal;

  return (
    <div className="app-shell app-shell--night home">
      <div className="app-shell__scroll">
        <StatusBar />

        <div className="home__top">
          <div className="home__header">
            <p className="home__brand type-semibold-20">NovaPay</p>
            <Avatar />
          </div>

          <div className="home__balance">
            <p className="home__balance-label type-medium-14">
              Available Balance
            </p>
            <p className="home__balance-amount type-bold-36">
              {formatPKR(WALLET_BALANCE)}
            </p>
            <p className="home__account type-medium-14">
              Salary account · {ACCOUNT_NUMBER}
            </p>
          </div>

          <div className="home__actions">
            <ActionButton icon="arrow-up-right" label="Send Money" />
            <ActionButton
              icon="arrow-down-left"
              label="Receive Money"
              variant="primary"
            />
          </div>

          {overdue ? (
            <PromoCard
              tone="alert"
              title={`Advance · ${DAYS_LATE} days late`}
              body={`${formatPKR(totalFor(overdue))} owed. No fees have been added.`}
              onClick={onOpenAdvance}
            />
          ) : (
            <PromoCard
              title="Salary Advance"
              body="Cash before payday. One fixed fee, one repayment"
              onClick={onOpenAdvance}
            />
          )}
        </div>

        <div className="home__sheet">
          <span className="home__grabber" />
          <div className="home__activity">
            {ACTIVITY.map((group) => (
              <div key={group.heading}>
                <p className="home__group-heading type-medium-16">
                  {group.heading}
                </p>
                {group.transactions.map((transaction, index) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    showDivider={index < group.transactions.length - 1}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
