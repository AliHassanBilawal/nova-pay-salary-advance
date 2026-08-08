import { Icon } from "./Icon";
import "./NavBar.css";

/**
 * Figma: NavBar (56:76). Back affordance left, title optically centred, and a
 * matching spacer right so the title stays centred whether or not the back
 * button is shown.
 *
 * The 24px glyph sits inside a 44px tap target — Figma's own docs flag the
 * 36px target as under the touch minimum, and this is the cheapest place to
 * fix it without moving anything visible.
 */
export function NavBar({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  return (
    <div className="nav-bar">
      {onBack ? (
        <button type="button" className="nav-bar__back" onClick={onBack}>
          <Icon name="chevron-left" size="20px" />
          <span className="sr-only">Back</span>
        </button>
      ) : (
        <span className="nav-bar__spacer" />
      )}
      <h1 className="nav-bar__title type-semibold-16">{title}</h1>
      <span className="nav-bar__spacer" />
    </div>
  );
}
