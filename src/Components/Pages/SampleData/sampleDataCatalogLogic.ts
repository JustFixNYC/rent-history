import type { RhSampleScenarioSummary } from "../../../api/account";
import { IMPLEMENTED_SAMPLE_FINDING_TYPES } from "../../../config/sampleDataFlow";
import { FINDING_MODULES } from "../FindingsReview/types/registry";
import { timelineComposers } from "../../TimelineElement/copy/compose/registry";

export type SampleCatalogSelectionMode = "timeline" | "finding";

export const ALL_SAMPLE_FINDING_TYPE_SLUGS =
  Object.keys(FINDING_MODULES).sort();

export type TypeOptionState =
  | { kind: "enabled" }
  | { kind: "disabled"; reason: "no_fixture" | "ui_not_ready" };

export function scenariosWithTimelineSlug(
  scenarios: readonly RhSampleScenarioSummary[],
  slug: string
): RhSampleScenarioSummary[] {
  return scenarios.filter((scenario) =>
    scenario.expected_timeline_slugs.includes(slug)
  );
}

export function scenariosWithFindingType(
  scenarios: readonly RhSampleScenarioSummary[],
  findingType: string
): RhSampleScenarioSummary[] {
  return scenarios.filter((scenario) =>
    scenario.expected_finding_types.includes(findingType)
  );
}

export function timelineSlugHasFixture(
  scenarios: readonly RhSampleScenarioSummary[],
  slug: string
): boolean {
  return scenariosWithTimelineSlug(scenarios, slug).length > 0;
}

/** Sorted unique timeline slugs from the sample-scenarios catalog. */
export function uniqueTimelineSlugsFromScenarios(
  scenarios: readonly RhSampleScenarioSummary[]
): string[] {
  const slugs = new Set<string>();
  for (const scenario of scenarios) {
    for (const slug of scenario.expected_timeline_slugs) {
      slugs.add(slug);
    }
  }
  return [...slugs].sort();
}

export function findingTypeHasFixture(
  scenarios: readonly RhSampleScenarioSummary[],
  findingType: string
): boolean {
  return scenariosWithFindingType(scenarios, findingType).length > 0;
}

export function getTimelineTypeOptionState(
  scenarios: readonly RhSampleScenarioSummary[],
  slug: string
): TypeOptionState {
  if (!(slug in timelineComposers)) {
    return { kind: "disabled", reason: "ui_not_ready" };
  }
  if (!timelineSlugHasFixture(scenarios, slug)) {
    return { kind: "disabled", reason: "no_fixture" };
  }
  return { kind: "enabled" };
}

export function getFindingTypeOptionState(
  scenarios: readonly RhSampleScenarioSummary[],
  findingType: string
): TypeOptionState {
  if (!IMPLEMENTED_SAMPLE_FINDING_TYPES.has(findingType)) {
    return { kind: "disabled", reason: "ui_not_ready" };
  }
  if (!findingTypeHasFixture(scenarios, findingType)) {
    return { kind: "disabled", reason: "no_fixture" };
  }
  return { kind: "enabled" };
}

export type CatalogSelectionFromScenarioId = {
  mode: SampleCatalogSelectionMode;
  selectedSlug: string;
  variantScenarioId?: string;
};

/**
 * Derives catalog filter state from a scenario id for resume / deep links.
 * Prefers timeline slugs that map to an enabled timeline option, else finding types.
 */
export function resolveCatalogSelectionFromScenarioId(
  scenarios: readonly RhSampleScenarioSummary[],
  scenarioId: string
): CatalogSelectionFromScenarioId | null {
  const scenario = scenarios.find((entry) => entry.id === scenarioId);
  if (!scenario) {
    return null;
  }

  for (const slug of scenario.expected_timeline_slugs) {
    if (getTimelineTypeOptionState(scenarios, slug).kind === "enabled") {
      const matches = scenariosWithTimelineSlug(scenarios, slug);
      const variantScenarioId = matches.length > 1 ? scenarioId : undefined;
      return { mode: "timeline", selectedSlug: slug, variantScenarioId };
    }
  }

  for (const findingType of scenario.expected_finding_types) {
    if (getFindingTypeOptionState(scenarios, findingType).kind === "enabled") {
      const matches = scenariosWithFindingType(scenarios, findingType);
      const variantScenarioId = matches.length > 1 ? scenarioId : undefined;
      return { mode: "finding", selectedSlug: findingType, variantScenarioId };
    }
  }

  return null;
}

export function resolveScenariosForSelection(
  mode: SampleCatalogSelectionMode,
  scenarios: readonly RhSampleScenarioSummary[],
  selectedSlug: string | null
): RhSampleScenarioSummary[] {
  if (!selectedSlug) {
    return [];
  }
  if (mode === "timeline") {
    if (
      getTimelineTypeOptionState(scenarios, selectedSlug).kind !== "enabled"
    ) {
      return [];
    }
    return scenariosWithTimelineSlug(scenarios, selectedSlug);
  }
  if (getFindingTypeOptionState(scenarios, selectedSlug).kind !== "enabled") {
    return [];
  }
  return scenariosWithFindingType(scenarios, selectedSlug);
}
