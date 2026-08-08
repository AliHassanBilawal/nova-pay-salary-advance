import { Card } from "./Card";
import "./NeverDoCard.css";

/**
 * "What we'll never do?" — the same card on the two declined screens and the
 * overdue screen. A promise list, so it is a list in the markup too.
 */
export function NeverDoCard({ promises }: { promises: string[] }) {
  return (
    <Card tone="panel" className="never-do">
      <h2 className="never-do__title type-semibold-18">What we’ll never do?</h2>
      <ul className="never-do__list">
        {promises.map((promise) => (
          <li key={promise} className="never-do__item type-medium-14">
            {promise}
          </li>
        ))}
      </ul>
    </Card>
  );
}
