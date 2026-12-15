import { describe, expect, it } from "vitest";

import type { RhSampleScenarioSummary } from "../../../api/account";

import {
  getFindingTypeOptionState,
  getTimelineTypeOptionState,
  resolveCatalogSelectionFromScenarioId,
  resolveScenariosForSelection,
  scenariosWithTimelineSlug,
  uniqueTimelineSlugsFromScenarios,
} from "./sampleDataCatalogLogic";

const DESTAB_SUMMARY: RhSampleScenarioSummary = {
  id: "destab_viol_prehstpa",
  label: "Pre-HSTPA destabilization (viol)",
  description: "Fixture",
  expected_timeline_slugs: ["destab__viol__prehstpa"],
  expected_finding_types: ["HRVD", "OVERCHARGE_PREHSTPA"],
  review_notes: "Review notes",
};

const DESTAB_HRVD_SUMMARY: RhSampleScenarioSummary = {
  id: "destab_hrvd_viol_prehstpa",
  label: "Pre-HSTPA HRVD-noted destabilization (viol)",
  description: "Fixture",
  expected_timeline_slugs: ["destab__hrvd__viol__prehstpa"],
  expected_finding_types: ["HRVD", "OVERCHARGE_PREHSTPA"],
  review_notes: "Review notes",
};

const UI_NOT_READY_SUMMARY: RhSampleScenarioSummary = {
  id: "future_timeline_slug",
  label: "BE-only slug",
  description: "Fixture",
  expected_timeline_slugs: ["destab__future__not_in_composers"],
  expected_finding_types: ["HRVD"],
  review_notes: "",
};

const scenarios = [DESTAB_SUMMARY];
const bothDestabScenarios = [DESTAB_SUMMARY, DESTAB_HRVD_SUMMARY];

describe("sampleDataCatalogLogic", () => {
  it("collects unique sorted timeline slugs from scenarios", () => {
    expect(uniqueTimelineSlugsFromScenarios(bothDestabScenarios)).toEqual([
      "destab__hrvd__viol__prehstpa",
      "destab__viol__prehstpa",
    ]);
  });

  it("enables destab timeline slug when fixture and UI exist", () => {
    expect(
      getTimelineTypeOptionState(scenarios, "destab__viol__prehstpa")
    ).toEqual({ kind: "enabled" });
  });

  it("enables destab hrvd timeline slug when fixture and UI exist", () => {
    expect(
      getTimelineTypeOptionState(
        bothDestabScenarios,
        "destab__hrvd__viol__prehstpa"
      )
    ).toEqual({ kind: "enabled" });
  });

  it("disables timeline slug when report UI is not ready", () => {
    expect(
      getTimelineTypeOptionState(
        [UI_NOT_READY_SUMMARY],
        "destab__future__not_in_composers"
      )
    ).toEqual({ kind: "disabled", reason: "ui_not_ready" });
  });

  it("disables timeline slug when no fixture in catalog", () => {
    expect(
      getTimelineTypeOptionState(scenarios, "destab__viol__posthstpa")
    ).toEqual({ kind: "disabled", reason: "no_fixture" });
  });

  it("disables finding type without fixture", () => {
    expect(getFindingTypeOptionState(scenarios, "PREFRENT_421A")).toEqual({
      kind: "disabled",
      reason: "no_fixture",
    });
  });

  it("enables HRVD finding when fixture exists", () => {
    expect(getFindingTypeOptionState(scenarios, "HRVD")).toEqual({
      kind: "enabled",
    });
  });

  it("resolves scenario id for timeline selection", () => {
    const matches = resolveScenariosForSelection(
      "timeline",
      scenarios,
      "destab__viol__prehstpa"
    );
    expect(matches).toHaveLength(1);
    expect(matches[0].id).toBe("destab_viol_prehstpa");
  });

  it("derives catalog selection from scenario id for deep links", () => {
    expect(
      resolveCatalogSelectionFromScenarioId(scenarios, "destab_viol_prehstpa")
    ).toEqual({
      mode: "timeline",
      selectedSlug: "destab__viol__prehstpa",
    });
  });

  it("derives catalog selection for hrvd destab deep links", () => {
    expect(
      resolveCatalogSelectionFromScenarioId(
        bothDestabScenarios,
        "destab_hrvd_viol_prehstpa"
      )
    ).toEqual({
      mode: "timeline",
      selectedSlug: "destab__hrvd__viol__prehstpa",
    });
  });

  it("resolves scenario by finding type", () => {
    const matches = resolveScenariosForSelection(
      "finding",
      scenarios,
      "OVERCHARGE_PREHSTPA"
    );
    expect(
      scenariosWithTimelineSlug(scenarios, "destab__viol__prehstpa")
    ).toHaveLength(1);
    expect(matches[0].id).toBe("destab_viol_prehstpa");
  });
});
