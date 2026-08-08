import { Icon } from "./Icon";
import "./Avatar.css";

/**
 * Figma: Avatar (45:62). 40px, on the night gradient. Falls back to a user
 * glyph on a white-16% circle — no photo asset was supplied with the design.
 */
export function Avatar() {
  return (
    <span className="avatar">
      <Icon name="user" />
    </span>
  );
}
