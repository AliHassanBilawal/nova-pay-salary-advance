import { useLayoutEffect, useRef, useState } from "react";
import "./HeroCard.css";

/**
 * Figma: HeroCard (127:2198). The translucent card on the night gradient that
 * states the headline number, with an eyebrow pill notched into its top edge.
 *
 * The notch is a real cut-out — the gradient shows through the gap around the
 * pill — so the card's fill is masked rather than the pill being given a ring.
 * The mask has to know how wide the pill is, and the pill is sized by its text
 * (and by whenever Inter finishes loading), so the width is measured rather
 * than hardcoded to the 130px in the Figma frame. See HeroCard.css.
 */
export function HeroCard({
  eyebrow,
  headline,
  body,
  /**
   * "display" is the 30px used when the headline is a number; "title" is the
   * 24px used when it is a sentence. Both appear in the Figma frames.
   */
  headlineSize = "display",
}: {
  eyebrow: string;
  headline: string;
  body: string;
  headlineSize?: "display" | "title";
}) {
  const pillRef = useRef<HTMLSpanElement>(null);
  const [pillWidth, setPillWidth] = useState(0);

  useLayoutEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    // offsetWidth, not contentRect — the notch has to clear the pill's padding.
    const observer = new ResizeObserver(() => setPillWidth(pill.offsetWidth));
    observer.observe(pill);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="hero-card"
      style={{ ["--pill-width" as string]: `${pillWidth}px` }}
    >
      <span ref={pillRef} className="hero-card__pill type-medium-12">
        {eyebrow}
      </span>
      {/* Only cut the notch once the pill has been measured. */}
      <div className={`hero-card__fill${pillWidth ? " hero-card__fill--notched" : ""}`} />
      <div className="hero-card__copy">
        <p
          className={`hero-card__headline ${
            headlineSize === "display" ? "type-bold-30" : "type-bold-24"
          }`}
        >
          {headline}
        </p>
        <p className="hero-card__body type-medium-14">{body}</p>
      </div>
    </div>
  );
}
