import { useState } from "react";

import { Accordion } from "../components/Accordion";
import { ActionButton } from "../components/ActionButton";
import { AmountOption } from "../components/AmountOption";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { BottomBar } from "../components/BottomBar";
import { Button } from "../components/Button";
import { Callout } from "../components/Callout";
import { Card } from "../components/Card";
import { HeroCard } from "../components/HeroCard";
import { NavBar } from "../components/NavBar";
import { PromoCard } from "../components/PromoCard";
import { SpecRow } from "../components/SpecRow";
import { StatusBar } from "../components/StatusBar";
import { TransactionRow } from "../components/TransactionRow";
import { ACTIVITY } from "../data/activity";
import { AMOUNTS } from "../lib/constants";
import { repaymentDateShort } from "../lib/dates";
import { feeFor, formatPKR, totalFor } from "../lib/money";
import "./ComponentGallery.css";

/**
 * Every shared component, on the surface it belongs on, in one scrollable
 * page. Not part of the six scenarios — a review aid, reachable at #/gallery.
 */
export function ComponentGallery({ onExit }: { onExit: () => void }) {
  const [selected, setSelected] = useState(15_000);
  const [openPanel, setOpenPanel] = useState<string | null>("collected");

  return (
    <div className="app-shell app-shell--night gallery">
      <div className="app-shell__scroll">
        <StatusBar />
        <NavBar title="Components" onBack={onExit} />

        <div className="gallery__night">
          <Label tone="night">HeroCard</Label>
          <HeroCard
            eyebrow="Your limit today"
            headline={formatPKR(15_000)}
            body="Set by your salary history with NovaPay. It rises as you repay on time."
          />

          <Label tone="night">ActionButton · Avatar</Label>
          <div className="gallery__row">
            <ActionButton icon="arrow-up-right" label="Send Money" />
            <ActionButton
              icon="arrow-down-left"
              label="Receive Money"
              variant="primary"
            />
            <Avatar />
          </div>

          <Label tone="night">PromoCard</Label>
          <PromoCard
            title="Salary Advance"
            body="Cash before payday. One fixed fee, one repayment"
            onClick={() => {}}
          />
          <PromoCard
            icon="wallet"
            tone="alert"
            title="Advance · 6 days late"
            body="PKR 10,300 owed. No fees have been added."
            onClick={() => {}}
          />
        </div>

        <div className="gallery__sheet">
          <Label>AmountOption — tap to select, fee and total recalculate</Label>
          <div className="gallery__stack">
            {AMOUNTS.map((amount) => (
              <AmountOption
                key={amount}
                amount={amount}
                selected={selected === amount}
                onSelect={() => setSelected(amount)}
              />
            ))}
            <AmountOption
              amount={15_000}
              selected={false}
              locked
              lockedReason="Exceeds your limit"
              lockedFooter="Opens after you repay one advance on time"
              onSelect={() => {}}
            />
          </div>

          <Label>Card + SpecRow</Label>
          <Card raised>
            <SpecRow
              label="Sent to your wallet today"
              value={formatPKR(selected)}
            />
            <SpecRow
              label="One-time fee (3%)"
              value={formatPKR(feeFor(selected))}
            />
            <SpecRow
              label="Total to repay"
              value={formatPKR(totalFor(selected))}
              emphasis="brand"
            />
            <SpecRow label="Repayment date" value={repaymentDateShort} />
          </Card>

          <Label>Callout</Label>
          <Callout>
            {formatPKR(feeFor(selected))} is the entire cost. No monthly
            interest, no processing charge, and nothing is added if you’re late.
          </Callout>
          <Callout tone="caution">
            What actually happens now? On day 30 this becomes a default and goes
            to the credit bureau.
          </Callout>

          <Label>Accordion — tap to open and close</Label>
          <Accordion
            title="How repayment is collected"
            lead={`Automatically from your wallet on ${repaymentDateShort}.`}
            paragraphs={[
              "You can repay early any day. The fee stays the same either way — no reward for early, no penalty for using the full term.",
            ]}
            open={openPanel === "collected"}
            onToggle={() =>
              setOpenPanel(openPanel === "collected" ? null : "collected")
            }
          />

          <Label>Badge</Label>
          <div className="gallery__row">
            <Badge>UNAVAILABLE</Badge>
          </div>

          <Label>Button</Label>
          <div className="gallery__stack">
            <Button>Accept — send me {formatPKR(selected)}</Button>
            <Button variant="secondary">Back to wallet</Button>
            <Button size="md" labelSize="md">
              Primary · MD
            </Button>
            <Button disabled>Disabled</Button>
          </div>

          <Label>TransactionRow — bill · out · in</Label>
          <div>
            {ACTIVITY.flatMap((group) => group.transactions).map(
              (t, i, all) => (
                <TransactionRow
                  key={t.id}
                  transaction={t}
                  showDivider={i < all.length - 1}
                />
              ),
            )}
          </div>
        </div>
      </div>

      <BottomBar
        summaryLabel={`You repay on ${repaymentDateShort}`}
        summaryValue={formatPKR(totalFor(selected))}
      >
        <Button>Accept — send me {formatPKR(selected)}</Button>
      </BottomBar>
    </div>
  );
}

function Label({
  children,
  tone = "sheet",
}: {
  children: string;
  tone?: "sheet" | "night";
}) {
  return <p className={`gallery__label gallery__label--${tone}`}>{children}</p>;
}
