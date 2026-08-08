import { Icon, type IconName } from "./Icon";
import "./PromoCard.css";

/**
 * Figma: PromoCard (45:51). The tappable entry-point card on the night
 * gradient. Its surface is white-16%, and the icon tile stacks a second 16%
 * layer for a subtle lift. Card and Panel are white-surface only, so neither
 * could sit on the gradient.
 *
 * `tone="alert"` is the overdue-advance variant on the 6-days-late Home
 * screen: an amber tile, and no borrow CTA anywhere on the card.
 */
export function PromoCard({
  icon = "card-wallet",
  title,
  body,
  tone = "default",
  onClick,
}: {
  icon?: IconName;
  title: string;
  body: string;
  tone?: "default" | "alert";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`promo-card promo-card--${tone}`}
      onClick={onClick}
    >
      <span className="promo-card__tile">
        <Icon name={icon} size="26px" />
      </span>
      <span className="promo-card__text">
        <span className="promo-card__title type-semibold-16">{title}</span>
        <span className="promo-card__body type-medium-12">{body}</span>
      </span>
      <Icon name="chevron-right" />
    </button>
  );
}
