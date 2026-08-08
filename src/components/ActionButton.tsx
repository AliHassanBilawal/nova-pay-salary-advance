import { Icon, type IconName } from "./Icon";
import "./ActionButton.css";

/**
 * Figma: ActionButton (43:51) — Variant = Primary / Secondary.
 *
 * The half-width action pair on the Home screen: leading icon, label, 48px
 * tall. A separate component from Button because NovaKit's Button has no icon
 * slot and is hardcoded full-width — Figma's own note says bending it would be
 * worse than adding this.
 */
export function ActionButton({
  icon,
  label,
  variant = "secondary",
  onClick,
}: {
  icon: IconName;
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={`action-button action-button--${variant}`}
      onClick={onClick}
    >
      <Icon name={icon} />
      <span className="type-semibold-14">{label}</span>
    </button>
  );
}
