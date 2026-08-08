import { Icon } from "./Icon";
import "./StatusBar.css";

/**
 * Figma: StatusBar (45:66). Chrome, not product UI — an iOS status bar drawn
 * on the night background so the screens read as a phone. Purely decorative,
 * so it is hidden from assistive tech.
 */
export function StatusBar({ time = "5:13", battery = "76" }) {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-bar__time type-semibold-16">{time}</span>
      <span className="status-bar__glyphs">
        <span className="status-bar__cellular">
          <i /> <i /> <i /> <i />
        </span>
        <Icon name="wifi" className="status-bar__wifi" />
        <span className="status-bar__battery">{battery}</span>
      </span>
    </div>
  );
}
