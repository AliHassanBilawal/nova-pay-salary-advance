import { useLayoutEffect, useRef, type ReactNode } from "react";
import "./BottomBar.css";

/**
 * Figma: BottomBar (56:82 Single CTA / 104:8707 Double CTA).
 *
 * Sticky commit bar. The action never scrolls away, and the optional summary
 * line repeats the two facts the borrower is agreeing to — what they repay and
 * when — right beside the button that agrees to them.
 *
 * It publishes its own height as --bottom-bar-height so the Scenarios chip can
 * float clear of it. The height varies with the number of actions and whether
 * there is a summary line, so it is measured rather than assumed.
 */
export function BottomBar({
  summaryLabel,
  summaryValue,
  children,
}: {
  summaryLabel?: string;
  summaryValue?: string;
  /** One or two Buttons. */
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const root = document.documentElement;
    const publish = () =>
      root.style.setProperty("--bottom-bar-height", `${bar.offsetHeight}px`);

    const observer = new ResizeObserver(publish);
    observer.observe(bar);
    publish();

    return () => {
      observer.disconnect();
      // Screens without a bottom bar must not inherit a stale height.
      root.style.removeProperty("--bottom-bar-height");
    };
  }, []);

  return (
    <div className="bottom-bar" ref={ref}>
      {summaryLabel ? (
        <div className="bottom-bar__summary">
          <span className="bottom-bar__summary-label type-medium-14">
            {summaryLabel}
          </span>
          <span className="bottom-bar__summary-value type-semibold-16">
            {summaryValue}
          </span>
        </div>
      ) : null}
      {children}
    </div>
  );
}
