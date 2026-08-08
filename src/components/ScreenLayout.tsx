import type { ReactNode } from "react";
import { NavBar } from "./NavBar";
import { StatusBar } from "./StatusBar";
import "./ScreenLayout.css";

/**
 * The shape every advance screen shares: the night gradient behind everything,
 * a status bar, a nav bar, then content, then a sticky bottom bar.
 *
 * Two arrangements appear in the Figma frames:
 *
 *  - stacked   — night content, then a sheet that starts where that content
 *                ends. Choose amount, About your limit, Advance sent, both
 *                declines.
 *  - floating  — content begins straight under the nav bar on the gradient,
 *                and the sheet is a backdrop that starts partway down, so the
 *                first card straddles the sheet's top edge. Before you accept,
 *                Offer reduced, the overdue screen.
 */
export function ScreenLayout({
  title,
  onBack,
  night,
  children,
  bottomBar,
  sheetTone = "white",
  /** Set to switch to the floating arrangement: how far down the sheet starts. */
  sheetTop,
}: {
  title: string;
  onBack: () => void;
  night?: ReactNode;
  children: ReactNode;
  bottomBar?: ReactNode;
  sheetTone?: "white" | "muted";
  sheetTop?: string;
}) {
  const floating = sheetTop !== undefined;

  return (
    <div className="app-shell app-shell--night screen">
      {/* Only this scrolls. The bottom bar is a sibling, so it is pinned by
          the layout rather than by position: sticky. */}
      <div className="app-shell__scroll">
        <StatusBar />
        <NavBar title={title} onBack={onBack} />

        {night ? <div className="screen__night">{night}</div> : null}

        <div
          className={`screen__body${floating ? " screen__body--floating" : ""}`}
          style={floating ? { ["--sheet-top" as string]: sheetTop } : undefined}
        >
          <div className={`screen__sheet screen__sheet--${sheetTone}`} />
          <div className="screen__content">{children}</div>
        </div>
      </div>

      {bottomBar}
    </div>
  );
}
