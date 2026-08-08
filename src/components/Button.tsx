import type { ReactNode } from "react";
import "./Button.css";

/**
 * Figma: Button (19:2) — Variant × Size × State.
 *
 * Full-width by default, because NovaKit buttons stretch to their container
 * rather than hug their label. There is no hover state: the product is
 * mobile-first, and Figma's "Pressed" maps to :active.
 *
 * Two deliberate departures from the Figma component, both noted in the README:
 *
 *  - `labelSize` is separate from `size`. Figma's BottomBar already overrides
 *    the lg button's 20px label down to 14px because commit copy like
 *    "Repay early — total stays PKR 15,450" wraps at 20px. The Figma docs flag
 *    this as a bug in the component; splitting the props is the fix.
 *  - `surface="night"` inverts the primary action to a white fill. The violet
 *    fill measures 2.42:1 on the night gradient, under the 3:1 an interactive
 *    control needs.
 */

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  labelSize?: "sm" | "md" | "lg";
  surface?: "light" | "night";
  disabled?: boolean;
};

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "lg",
  labelSize = "sm",
  surface = "light",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={[
        "button",
        `button--${variant}`,
        `button--${size}`,
        `button--label-${labelSize}`,
        `button--on-${surface}`,
      ].join(" ")}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
