import "./Icon.css";

import arrowDownLeft from "../assets/icons/arrow-down-left.svg?raw";
import arrowUpRight from "../assets/icons/arrow-up-right.svg?raw";
import card from "../assets/icons/card.svg?raw";
import cardWallet from "../assets/icons/card-wallet.svg?raw";
import check from "../assets/icons/check.svg?raw";
import checkBadge from "../assets/icons/check-badge.svg?raw";
import chevronDown from "../assets/icons/chevron-down.svg?raw";
import chevronLeft from "../assets/icons/chevron-left.svg?raw";
import chevronRight from "../assets/icons/chevron-right.svg?raw";
import info from "../assets/icons/info.svg?raw";
import user from "../assets/icons/user.svg?raw";
import wallet from "../assets/icons/wallet.svg?raw";
import wifi from "../assets/icons/wifi.svg?raw";

/**
 * The icon set, exported from the Figma Components page.
 *
 * Each file is inlined rather than loaded through <img> so that its
 * `stroke="currentColor"` picks up the CSS `color` of whatever is around it —
 * which is always a token. That is the only reason these are inlined.
 */
const ICONS = {
  "arrow-down-left": arrowDownLeft,
  "arrow-up-right": arrowUpRight,
  card,
  "card-wallet": cardWallet,
  check,
  "check-badge": checkBadge,
  "chevron-down": chevronDown,
  "chevron-left": chevronLeft,
  "chevron-right": chevronRight,
  info,
  user,
  wallet,
  wifi,
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = {
  name: IconName;
  /** Box the glyph is drawn into. Defaults to size/icon (20px). */
  size?: string;
  className?: string;
};

export function Icon({ name, size, className }: IconProps) {
  return (
    <span
      className={["icon", className].filter(Boolean).join(" ")}
      style={size ? { ["--icon-size" as string]: size } : undefined}
      aria-hidden="true"
      // The markup is our own committed asset file, not user input.
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}
