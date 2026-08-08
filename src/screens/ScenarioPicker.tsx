import { Icon } from "../components/Icon";
import { SCENARIOS, type ScenarioId } from "../lib/scenarios";
import "./ScenarioPicker.css";

/**
 * The home route. Six scenarios, each with the one line that says what it is
 * there to show. Picking one opens it full-screen with no picker visible.
 */
export function ScenarioPicker({
  onPick,
}: {
  onPick: (id: ScenarioId) => void;
}) {
  return (
    <div className="app-shell app-shell--night">
      <div className="app-shell__scroll picker">
        <header className="picker__header">
          <p className="picker__brand type-semibold-20">NovaPay</p>
          <h1 className="picker__title type-bold-30">Salary Advance</h1>
          <p className="picker__subtitle type-medium-14">
            Six scenarios from the design file. Every figure is calculated —
            pick an amount and the fee and total follow it through the flow.
          </p>
        </header>

        <ul className="picker__list">
          {SCENARIOS.map((scenario) => (
            <li key={scenario.id}>
              <button
                type="button"
                className="picker__item"
                onClick={() => onPick(scenario.id)}
              >
                <span className="picker__item-text">
                  <span className="picker__item-title type-semibold-16">
                    {scenario.title}
                  </span>
                  <span className="picker__item-blurb type-medium-12">
                    {scenario.blurb}
                  </span>
                </span>
                <Icon name="chevron-right" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
