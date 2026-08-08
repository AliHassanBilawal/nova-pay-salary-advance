import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  getScenario,
  isScenarioId,
  type ScenarioId,
  type ScreenId,
} from "./scenarios";

/**
 * Navigation and flow state for the whole prototype.
 *
 * The current position lives in the URL hash — "#/haircut/before-you-accept" —
 * so the phone's back gesture, a refresh and a shared link all behave.
 *
 * Each history entry carries a counter in history.state. Comparing the counter
 * we land on against the one we left tells us which way we moved, which is what
 * decides whether the screen animates in from below or from above. A popstate
 * listener alone cannot tell you that: fragment navigation fires popstate for
 * forward moves too, so everything would look like a back.
 */

export type Route = {
  /** null means the scenario picker is showing. */
  scenario: ScenarioId | null;
  screen: ScreenId;
};

/** Which way the last navigation went. Drives the screen transition. */
export type Direction = "forward" | "back";

const PICKER: Route = { scenario: null, screen: "home" };

function parseHash(): Route {
  const [, scenarioId, screenId] = window.location.hash.split("/");
  if (!scenarioId || !isScenarioId(scenarioId)) return PICKER;

  const scenario = getScenario(scenarioId);
  // Ignore a screen this scenario cannot reach (hand-edited or stale link).
  const screen = scenario.screens.find((s) => s === screenId) ?? "home";
  return { scenario: scenarioId, screen };
}

function toHash(route: Route): string {
  return route.scenario ? `#/${route.scenario}/${route.screen}` : "#/";
}

function entryIndex(): number {
  return (window.history.state as { novaIndex?: number } | null)?.novaIndex ?? 0;
}

export function useFlow() {
  const [route, setRoute] = useState<Route>(parseHash);
  const [direction, setDirection] = useState<Direction>("forward");
  const indexRef = useRef(entryIndex());

  // Stamp the entry we loaded on, so the first back() has something to compare.
  useEffect(() => {
    if ((window.history.state as { novaIndex?: number } | null)?.novaIndex === undefined) {
      window.history.replaceState({ novaIndex: 0 }, "");
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const landed = entryIndex();
      setDirection(landed < indexRef.current ? "back" : "forward");
      indexRef.current = landed;
      setRoute(parseHash());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // pushState does not fire hashchange, so this only catches a hand-edited URL
  // or a pasted link. It syncs the route without claiming a direction.
  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  /** Push a new entry and move to it. */
  const push = useCallback((next: Route, as: Direction) => {
    const index = indexRef.current + 1;
    window.history.pushState({ novaIndex: index }, "", toHash(next));
    indexRef.current = index;
    setDirection(as);
    setRoute(next);
  }, []);

  const go = useCallback(
    (next: Route) => push(next, "forward"),
    [push],
  );

  const back = useCallback(() => {
    if (indexRef.current === 0) {
      // Nothing of ours to pop — someone deep-linked straight into a screen.
      push(PICKER, "back");
      return;
    }
    // popstate sets both the route and the direction.
    window.history.back();
  }, [push]);

  const exitToPicker = useCallback(() => push(PICKER, "back"), [push]);

  const openScenario = useCallback(
    (id: ScenarioId) => go({ scenario: id, screen: "home" }),
    [go],
  );

  const goToScreen = useCallback(
    (screen: ScreenId) => {
      if (!route.scenario) return;
      go({ scenario: route.scenario, screen });
    },
    [go, route.scenario],
  );

  const scenario = useMemo(
    () => (route.scenario ? getScenario(route.scenario) : null),
    [route.scenario],
  );

  // ---- Flow state -----------------------------------------------------------

  /** The tier the borrower has selected on Choose amount. */
  const [amount, setAmount] = useState(0);
  /** Which accordion is open. One at a time, matching the Figma frames. */
  const [openPanel, setOpenPanel] = useState<string | null>(null);

  // Entering a scenario resets the selection to that scenario's default tier.
  useEffect(() => {
    setAmount(scenario?.defaultAmount ?? 0);
  }, [scenario]);

  // Accordions start closed on every new screen.
  useEffect(() => {
    setOpenPanel(null);
  }, [route.screen]);

  const togglePanel = useCallback((id: string) => {
    setOpenPanel((open) => (open === id ? null : id));
  }, []);

  return {
    route,
    direction,
    scenario,
    openScenario,
    goToScreen,
    back,
    exitToPicker,
    amount,
    setAmount,
    openPanel,
    togglePanel,
  };
}

export type Flow = ReturnType<typeof useFlow>;
