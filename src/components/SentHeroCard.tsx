import { Icon } from "./Icon";
import "./SentHeroCard.css";

/**
 * Figma: SentHeroCard (104:8818).
 *
 * The card's top edge is concave — it curves down and around the tick circle.
 * That shape is a real vector layer in the file ("Subtract", 104:8802), not
 * something border-radius can express, so it is exported and committed at
 * src/assets/shapes/sent-hero-card.svg and used as the card's mask.
 *
 * Measurements are read from the component, not estimated:
 *   badge ring   100px, 2px stroke — see --ring-on-night (Ellipse 78)
 *   white disc   70.732px, shadow --elevation-sent-badge (Ellipse 79)
 *   tick glyph   28.39 x 20.26, 4px round stroke (104:8812)
 *   overlap      the card overlaps the badge by 22px (mb-[-22px])
 *   notch depth  34px below the card's top edge
 */
export function SentHeroCard({
  amount,
  caption,
}: {
  amount: string;
  caption: string;
}) {
  return (
    <div className="sent-hero">
      <span className="sent-hero__badge">
        <span className="sent-hero__ring" />
        <span className="sent-hero__disc">
          <Icon name="check-badge" size="28.39px" className="sent-hero__tick" />
        </span>
      </span>

      <div className="sent-hero__card">
        <div className="sent-hero__copy">
          <p className="sent-hero__amount type-bold-30">{amount}</p>
          <p className="sent-hero__caption type-medium-14">{caption}</p>
        </div>
      </div>
    </div>
  );
}
