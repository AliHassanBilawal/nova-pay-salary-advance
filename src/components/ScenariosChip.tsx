import { Icon } from "./Icon";
import "./ScenariosChip.css";

/**
 * The way back to the picker.
 *
 * Not part of the design — the Figma frames are a shipping product, and a
 * shipping product has no scenario switcher. It sits bottom-left, floating
 * clear of the bottom bar, small and translucent, so it reads as a harness
 * control rather than product UI. It is on every screen in a scenario.
 */
export function ScenariosChip({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="scenarios-chip" onClick={onClick}>
      <Icon name="chevron-left" size="14px" />
      <span className="type-semibold-12">Scenarios</span>
    </button>
  );
}
