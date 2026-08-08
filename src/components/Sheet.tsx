import type { ReactNode } from "react";
import "./Sheet.css";

/**
 * The white panel that every advance screen's body sits in: rounded at the top
 * corners (radius/device, 28px), square at the bottom, and grows to fill
 * whatever is left of the screen under the night header.
 *
 * `tone="muted"` is the gray-50 fill used on Before you accept, where the
 * cards inside need to read as raised off the sheet.
 */
export function Sheet({
  children,
  tone = "white",
}: {
  children: ReactNode;
  tone?: "white" | "muted";
}) {
  return <div className={`sheet sheet--${tone}`}>{children}</div>;
}
