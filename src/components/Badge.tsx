import "./Badge.css";

/**
 * Figma: Badge (53:80). Muted status chip — the first real use of neutral/200
 * in the system. Used on a locked amount tier where the radio would be.
 */
export function Badge({ children }: { children: string }) {
  return <span className="badge">{children}</span>;
}
