import { Icon } from "./Icon";
import "./Accordion.css";

/**
 * Figma: Accordion (56:74) — State = Collapsed / Expanded.
 *
 * Answers live on the decision screen, not behind a terms link. The lead line
 * is the short answer; the paragraphs under the hairline are the long one.
 *
 * `paragraphs` rather than free children, because every use in the file has
 * the same shape: one lead line, a rule, then body paragraphs.
 */
export function Accordion({
  title,
  lead,
  paragraphs,
  open,
  onToggle,
}: {
  title: string;
  lead: string;
  paragraphs: string[];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="accordion">
      <button
        type="button"
        className="accordion__header"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="accordion__title type-medium-14">{title}</span>
        <Icon
          name="chevron-down"
          className={`accordion__chevron${open ? " accordion__chevron--open" : ""}`}
        />
      </button>

      {/* The body stays mounted so its height can be animated. `inert` keeps
          the collapsed copy out of the tab order and the accessibility tree. */}
      <div className={`accordion__reveal${open ? " accordion__reveal--open" : ""}`}>
        <div className="accordion__body" inert={!open}>
          <p className="accordion__lead type-medium-12">{lead}</p>
          <span className="accordion__rule" />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="accordion__paragraph type-medium-12">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
