import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { timelineComposers } from "./copy/compose/registry";
import { TimelineElement } from "./TimelineElement";
import { mapTimelineItemToProps } from "./mapTimelineItem";
import {
  allTimelineFindingTypes,
  getCatalogMockTimelineItem,
  mockTimelineElements,
} from "./mockData";
import type { TimelineItem } from "./types";

const baseItem = (
  overrides: Partial<TimelineItem> & Pick<TimelineItem, "type" | "pills">
): TimelineItem => ({
  year: 2000,
  data: {
    legal_rent: 1200,
    vacancy_amount: 240,
    previous_year: 1999,
    previous_rent: 1200,
    hrvd_amount: 2500,
    max_rent: 1512,
    lease_term: "1-year",
    unexplained_amount: 988,
    iai_amount: 1976,
    previous_tenancy_years: 8,
    vacancy_longevity_bonus_pct: 26,
    rent_after_bonus: 1512,
    longevity_amount: 72,
  },
  ...overrides,
});

describe("mapTimelineItemToProps", () => {
  beforeEach(() => {
    i18n.load("en", {});
    i18n.activate("en");
  });

  afterEach(() => {
    cleanup();
  });

  it("maps violation pill to primary variant", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__viol__prehstpa",
        pills: ["violation", "destabilized"],
      })
    );

    expect(props.variant).toBe("primary");
    expect(props.year).toBe(2000);
    expect(props.pills).toEqual(["violation", "destabilized"]);
    expect(props.whatThisMeans).toBeTruthy();
  });

  it("maps absence of violation pill to secondary variant", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__no_viol__prehstpa",
        pills: ["destabilized"],
      })
    );

    expect(props.variant).toBe("secondary");
    expect(props.whatThisMeans).toBeUndefined();
  });

  it("passes end_year through as endYear", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__viol__prehstpa",
        pills: ["violation", "destabilized"],
        end_year: 2005,
      })
    );

    expect(props.endYear).toBe(2005);
  });

  it("renders composed content through TimelineElement", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__viol__prehstpa",
        pills: ["violation", "destabilized"],
      })
    );

    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /does not appear to fully explain how the destabilization was legal/
    );
    expect(container.textContent).toMatch(/destabilization rent limit/);
    expect(container.textContent).toMatch(/Other possible explanations/);
    expect(
      document.querySelector(".timeline-element__evidence")?.textContent
    ).toMatch(/^Supporting evidence/);
    expect(screen.getByText(/What this means for you/i)).toBeInTheDocument();
  });

  it("renders destab__hrvd__viol__prehstpa with HIGH RENT VACANCY copy", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "destab__hrvd__viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/HIGH RENT VACANCY/);
    expect(container.textContent).toMatch(/destabilization rent limit/);
    expect(container.textContent).not.toMatch(/Other possible explanations/);
  });

  it("renders destab__viol__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "destab__viol__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
  });

  it("renders increase__no_viol__prehstpa explanation walkthrough with both bonuses", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "increase__no_viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /appears to explain how the increase was legal/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by 26%/
    );
    expect(container.textContent).toMatch(
      /equal to, or less than, the amount the landlord could have raised the rent to/
    );
  });

  it("renders increase__viol__prehstpa violation walkthrough with both bonuses", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "increase__viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /walks through the potential violation step-by-step/
    );
    expect(container.textContent).toMatch(
      /does not appear to fully explain how the increase was legal/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by 26%/
    );
    expect(container.textContent).toMatch(
      /question whether this rent increase was legal/
    );
  });

  it("renders increase__viol__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "increase__viol__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
    expect(container.textContent).not.toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by/
    );
  });

  it("renders increase__viol__prehstpa no bonus when vacancy_amount is omitted", () => {
    const item = getCatalogMockTimelineItem(
      "increase__viol__prehstpa",
      "no_bonus"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /no change in tenancy in 2000, the landlord could not have added a vacancy bonus or longevity bonus/
    );
  });

  it("renders increase__viol__prehstpa IAI noted on document lead", () => {
    const item = getCatalogMockTimelineItem(
      "increase__viol__prehstpa",
      "iai_noted"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /appears on your rent history in 2000/
    );
  });

  it("renders increase__no_viol__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "increase__no_viol__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus to increase the rent by another 20%/
    );
  });

  it("renders destab__no_viol__prehstpa explanation walkthrough with both bonuses", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "destab__no_viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /appears to be explained by what's in your rent history/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by 26%/
    );
    expect(container.textContent).toMatch(
      /brought the rent to the amount needed for high rent vacancy destabilization in 2000/
    );
  });

  it("renders destab__no_viol__prev_overcharge__prehstpa with prior violations preamble and both bonuses", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "destab__no_viol__prev_overcharge__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /earlier rent increase may have caused/
    );
    expect(container.textContent).toMatch(
      /Potential violations before 2010 may affect this destabilization/
    );
    expect(container.textContent).not.toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by 26%/
    );
    expect(container.textContent).toMatch(
      /brought the rent to the amount needed for high rent vacancy destabilization in 2010/
    );
  });

  it("renders destab__no_viol__prev_overcharge__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "destab__no_viol__prev_overcharge__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
    expect(container.textContent).not.toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by/
    );
  });

  it("renders destab__hrvd__no_viol__prehstpa with HRVD-noted explained title and appears walkthrough", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "destab__hrvd__no_viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/HIGH RENT VACANCY/);
    expect(container.textContent).toMatch(
      /appears to be explained by what's in your rent history/
    );
    expect(container.textContent).toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /appears to have reached that destabilization rent limit/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus and a longevity bonus to increase the rent by 26%/
    );
  });

  it("renders destab__hrvd__no_viol__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "destab__hrvd__no_viol__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
  });

  it("renders destab__no_viol__hrvd__prev_overcharge__prehstpa with prior violations and qualification copy", () => {
    const item = mockTimelineElements.find(
      (entry) =>
        entry.type === "destab__no_viol__hrvd__prev_overcharge__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/HIGH RENT VACANCY/);
    expect(container.textContent).toMatch(
      /earlier rent increase may have caused it to reach that limit sooner/
    );
    expect(container.textContent).toMatch(
      /Potential violations before 2010 may affect this destabilization/
    );
    expect(container.textContent).not.toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /whether the rent increase in 2005 was legal/
    );
  });

  it("renders destab__no_viol__hrvd__prev_overcharge__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "destab__no_viol__hrvd__prev_overcharge__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
  });

  it("renders destab__no_viol__prehstpa vacancy-only when longevity_amount is null", () => {
    const item = getCatalogMockTimelineItem(
      "destab__no_viol__prehstpa",
      "longevity_absent"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /could not have added a longevity bonus/
    );
    expect(container.textContent).toMatch(
      /vacancy bonus to increase the rent by another 20%/
    );
  });

  it("registry covers every TimelineFindingType", () => {
    const registryTypes = Object.keys(timelineComposers).sort();
    const mockTypes = [
      ...new Set(mockTimelineElements.map((item) => item.type)),
    ].sort();

    expect(registryTypes).toHaveLength(allTimelineFindingTypes.length);
    expect(mockTypes).toHaveLength(allTimelineFindingTypes.length);
    expect(registryTypes).toEqual(mockTypes);
  });

  it("maps no_finding to props without description (no toggle)", () => {
    const props = mapTimelineItemToProps({
      type: "no_finding",
      year: 2026,
      pills: [],
      data: {},
    });

    expect(props.description).toBeUndefined();
    expect(props.variant).toBe("secondary");

    render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} />
      </I18nProvider>
    );

    expect(
      screen.queryByRole("button", { name: /supporting evidence|details/i })
    ).not.toBeInTheDocument();
  });

  it("composes every mock timeline item without throwing", () => {
    for (const item of mockTimelineElements) {
      expect(() => mapTimelineItemToProps(item)).not.toThrow();
    }
  });

  it("allTimelineFindingTypes matches registry and catalog mocks compose", () => {
    expect(allTimelineFindingTypes.sort()).toEqual(
      Object.keys(timelineComposers).sort()
    );

    for (const type of allTimelineFindingTypes) {
      const item = getCatalogMockTimelineItem(type);
      expect(item.type).toBe(type);
      expect(() => mapTimelineItemToProps(item)).not.toThrow();
    }
  });
});

describe("CurrentRentRgbComparisonParagraph variants", () => {
  beforeEach(() => {
    i18n.load("en", {});
    i18n.activate("en");
  });

  afterEach(() => {
    cleanup();
  });

  it("renders exceeds and within outcomes differently", async () => {
    const { CurrentRentRgbComparisonParagraph } = await import(
      "./copy/paragraphs/CurrentRentRgbComparisonParagraph"
    );

    const { rerender, container } = render(
      <I18nProvider i18n={i18n}>
        <CurrentRentRgbComparisonParagraph
          comparisonYear={2026}
          currentRent={2800}
          maxRent={2100}
          outcome="exceeds"
        />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/appears to be more than/);

    rerender(
      <I18nProvider i18n={i18n}>
        <CurrentRentRgbComparisonParagraph
          comparisonYear={2026}
          currentRent={2000}
          maxRent={2100}
          outcome="within"
        />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/equal to or less than/);
  });
});

describe("TenantChangeParagraph variants", () => {
  beforeEach(() => {
    i18n.load("en", {});
    i18n.activate("en");
  });

  afterEach(() => {
    cleanup();
  });

  it("renders changed and unchanged copy", async () => {
    const { TenantChangeParagraph } = await import(
      "./copy/paragraphs/IncreasePreferentialParagraphs"
    );

    const { rerender, container } = render(
      <I18nProvider i18n={i18n}>
        <TenantChangeParagraph changed={false} />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/did not change/);

    rerender(
      <I18nProvider i18n={i18n}>
        <TenantChangeParagraph changed />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/changed from the prior year/);
  });
});

describe("Tax exemption program copy", () => {
  beforeEach(() => {
    i18n.load("en", {});
    i18n.activate("en");
  });

  afterEach(() => {
    cleanup();
  });

  const taxCopyPattern = /participation in tax exemption programs/i;

  it("renders destab__viol__posthstpa with post-HSTPA destabilization evidence", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__viol__posthstpa",
        year: 2021,
        pills: ["violation", "destabilized"],
        data: {},
      })
    );

    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /does not appear to fully explain how the destabilization was legal/
    );
    expect(container.textContent).toMatch(
      /walks through the potential violation step-by-step/
    );
    expect(container.textContent).toMatch(/tax exemption programs/i);
    expect(container.textContent).toMatch(/substantial rehabilitation/i);
    expect(container.textContent).toMatch(
      /no reasons listed in your rent history/
    );
    expect(container.textContent).toMatch(
      /specific reasons to question whether this destabilization was legal/
    );
    expect(
      document.querySelector(".timeline-element__evidence")?.textContent
    ).toMatch(/^Supporting evidence/);
    expect(screen.getByText(/What this means for you/i)).toBeInTheDocument();
  });

  it("renders destab__sub_rehab__posthstpa with explanation walkthrough and implications", () => {
    const props = mapTimelineItemToProps(
      baseItem({
        type: "destab__sub_rehab__posthstpa",
        year: 2021,
        pills: ["destabilized"],
        data: {},
      })
    );

    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /explained by substantial rehabilitation/
    );
    expect(container.textContent).toMatch(/2021/);
    expect(container.textContent).toMatch(
      /walks through the explanation step-by-step/
    );
    expect(container.textContent).toMatch(
      /SUB\.REHAB|substantial rehabilitation/i
    );
    expect(container.textContent).toMatch(
      /specific reasons to question this destabilization/
    );
    expect(container.textContent).toMatch(
      /cannot prove the substantial rehabilitation/
    );
    expect(screen.getByText(/What this means for you/i)).toBeInTheDocument();
  });

  it("renders increase_legal__viol__posthstpa step-by-step evidence", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "increase_legal__viol__posthstpa"
    );
    expect(item).toBeDefined();

    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /walks through the potential violation step-by-step/
    );
    expect(container.textContent).toMatch(/large amount from 2021 to 2022/);
    expect(container.textContent).toMatch(/1-year/);
    expect(container.textContent).toMatch(
      /question whether this rent increase was legal/
    );
  });

  it("renders increase_legal__viol__posthstpa IAI-noted lead when flagged", () => {
    const item = getCatalogMockTimelineItem(
      "increase_legal__viol__posthstpa",
      "iai_noted"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /appears on your rent history in 2022/
    );
  });

  it("renders increase_pref__viol__posthstpa step-by-step evidence", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "increase_pref__viol__posthstpa"
    );
    expect(item).toBeDefined();

    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/preferential rent increased/);
    expect(container.textContent).toMatch(/no change in tenancy from 2021/);
  });

  it("renders increase_pref__viol__posthstpa IAI-noted lead when flagged", () => {
    const item = getCatalogMockTimelineItem(
      "increase_pref__viol__posthstpa",
      "iai_noted"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /Another possible explanation for the large rent increase is if an/
    );
  });

  it("renders revoke_pref__viol__posthstpa step-by-step evidence", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "revoke_pref__viol__posthstpa"
    );
    expect(item).toBeDefined();

    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /preferential rent was removed in 2022/
    );
    expect(container.textContent).toMatch(
      /could not have removed the preferential rent/
    );
    expect(container.textContent).toMatch(
      /removal of the preferential rent was legal/
    );
  });

  it("renders increase_pref__no_viol__posthstpa explanation walkthrough", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "increase_pref__no_viol__posthstpa"
    );
    expect(item).toBeDefined();

    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /seems to explain how the increase was legal/
    );
    expect(container.textContent).toMatch(
      /change in tenancy from 2021 to 2022, the landlord could have raised the preferential/
    );
    expect(container.textContent).toMatch(
      /equal to, or less than, the amount the landlord could have raised the preferential rent to/
    );
    expect(container.textContent).not.toMatch(/no change in tenancy from 2021/);
  });

  it("renders revoke_pref__no_viol__posthstpa explanation walkthrough", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "revoke_pref__no_viol__posthstpa"
    );
    expect(item).toBeDefined();

    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /appears to explain how this was legal/
    );
    expect(container.textContent).toMatch(
      /no preferential rent listed in your rent history in 2022/
    );
    expect(container.textContent).toMatch(
      /could have removed the preferential rent and offered a legal regulated rent/
    );
    expect(container.textContent).not.toMatch(
      /could not have removed the preferential rent/
    );
  });

  it("renders outdated__viol__prehstpa with succession disqualifier", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "outdated__viol__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/only includes data up to 2015/);
    expect(container.textContent).toMatch(/inherited the lease through/);
    expect(container.textContent).toMatch(/vacancy bonus/);
  });

  it("renders outdated__viol__prehstpa__new_tenant with HRVD bullet", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "outdated__viol__prehstpa__new_tenant"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/high rent vacancy destabilization/i);
    expect(container.textContent).not.toMatch(/inherited the lease through/);
  });

  it("renders outdated_pref__viol__posthstpa preferential rent step", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "outdated_pref__viol__posthstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/preferential rent/i);
    expect(container.textContent).toMatch(/only includes data up to 2020/);
  });

  it("renders outdated_pref__viol__posthstpa__new_tenant IAI permission copy", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "outdated_pref__viol__posthstpa__new_tenant"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /permission from the tenants on the lease to make improvements/
    );
  });

  it("renders outdated__viol__posthstpa tax bullet without program", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "outdated__viol__posthstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/tax exemption programs/i);
    expect(container.textContent).toMatch(
      /permission from you or other tenants on the lease to make improvements/
    );
  });

  it("renders expiredlease__viol preferential rent step", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "expiredlease__viol"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/preferential rent/i);
    expect(container.textContent).toMatch(/tax exemption programs/i);
  });

  it("renders mismatch__viol with DHCR and current rent implications", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "mismatch__viol"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/DHCR/i);
    expect(container.textContent).toMatch(/current rent amount is legal/i);
    expect(container.textContent).toMatch(/appears to be less than \$2,500/);
  });

  it("renders nonreg_middle__viol__prehstpa__overcharge without vacancy bonus", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_middle__viol__prehstpa__overcharge"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2000 to 2003/
    );
    expect(container.textContent).toMatch(
      /no change in tenancy between 1999 and 2004/
    );
  });

  it("renders nonreg_middle__viol__prehstpa__overcharge with vacancy bonus confirmed", () => {
    const item = getCatalogMockTimelineItem(
      "nonreg_middle__viol__prehstpa__overcharge",
      "vacancy_confirmed"
    );
    const props = mapTimelineItemToProps(item);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/change in tenancy happened in 2000/);
    expect(container.textContent).toMatch(/20%/);
  });

  it("renders nonreg_middle__viol__posthstpa__overcharge", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_middle__viol__posthstpa__overcharge"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2021 to 2024/
    );
    expect(container.textContent).toMatch(
      /during the years of missing registration/
    );
  });

  it("renders nonreg_middle__prehstpa with within-allowable conclusion", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_middle__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2000 to 2003/
    );
    expect(container.textContent).toMatch(
      /stayed within the standard allowable rent increases, despite the missing registration/
    );
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_end with destabilization walkthrough and implications", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/2000-2023/);
    expect(container.textContent).toMatch(
      /missing registration from 2000 onward/i
    );
    expect(container.textContent).toMatch(/only includes data up to 2023/);
    expect(container.textContent).toMatch(
      /destabilized, either legally or illegally/i
    );
    expect(container.textContent).toMatch(/tax exemption programs/i);
    expect(container.textContent).toMatch(/substantial rehabilitation/i);
    expect(container.textContent).toMatch(
      /question what happened during the years of missing registration/i
    );
    expect(container.textContent).toMatch(/may still be rent stabilized/i);
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_end__prehstpa with reported rent within allowable", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end__prehstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2000 onward/
    );
    expect(container.textContent).toMatch(/based on what you let us know/);
    expect(container.textContent).toMatch(
      /stayed within the standard allowable rent increases, despite the missing registration/
    );
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_middle__posthstpa with within-allowable conclusion", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_middle__posthstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2021 to 2024/
    );
    expect(container.textContent).toMatch(
      /stayed within the standard allowable rent increases, despite the missing registration/
    );
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_end__posthstpa with reported rent within allowable", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end__posthstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2021 onward/
    );
    expect(container.textContent).toMatch(/based on what you let us know/);
    expect(container.textContent).toMatch(
      /stayed within the standard allowable rent increases, despite the missing registration/
    );
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_end__prefrent__posthstpa with preferential rent step", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end__prefrent__posthstpa"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2021 onward/
    );
    expect(container.textContent).toMatch(/preferential rent/i);
    expect(container.textContent).toMatch(
      /stayed within the standard allowable rent increases, despite the missing registration/
    );
    expect(container.textContent).not.toMatch(/potential violation/i);
  });

  it("renders nonreg_end__viol__prehstpa__overcharge with succession disqualifier", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end__viol__prehstpa__overcharge"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /missing registration from 2000 onward/
    );
    expect(container.textContent).toMatch(/inherited the lease through/);
    expect(container.textContent).toMatch(/still rent stabilized/);
  });

  it("renders nonreg_end__viol__prehstpa__overcharge__new_tenant with HRVD bullet", () => {
    const item = mockTimelineElements.find(
      (entry) =>
        entry.type === "nonreg_end__viol__prehstpa__overcharge__new_tenant"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/high rent vacancy destabilization/i);
    expect(container.textContent).not.toMatch(/inherited the lease through/);
    expect(container.textContent).not.toMatch(/still rent stabilized/);
  });

  it("renders nonreg_end_prefrent__viol__posthstpa__overcharge without HRVD or succession", () => {
    const item = mockTimelineElements.find(
      (entry) =>
        entry.type === "nonreg_end_prefrent__viol__posthstpa__overcharge"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(/preferential rent/i);
    expect(container.textContent).toMatch(
      /missing registration from 2021 onward/
    );
    expect(container.textContent).toMatch(
      /Possible explanations for the large rent increase/
    );
    expect(container.textContent).not.toMatch(
      /high rent vacancy destabilization/i
    );
    expect(container.textContent).not.toMatch(/inherited the lease through/);
    expect(container.textContent).not.toMatch(/still rent stabilized/);
  });

  it("renders nonreg_end_prefrent__viol__posthstpa__overcharge__new_tenant with new-tenant IAI copy", () => {
    const item = mockTimelineElements.find(
      (entry) =>
        entry.type ===
        "nonreg_end_prefrent__viol__posthstpa__overcharge__new_tenant"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /tenants on the lease to make improvements/
    );
    expect(container.textContent).not.toMatch(
      /high rent vacancy destabilization/i
    );
  });

  it("renders nonreg_end_legal__viol__posthstpa__overcharge without stabilization question", () => {
    const item = mockTimelineElements.find(
      (entry) => entry.type === "nonreg_end_legal__viol__posthstpa__overcharge"
    );
    expect(item).toBeDefined();
    const props = mapTimelineItemToProps(item!);
    const { container } = render(
      <I18nProvider i18n={i18n}>
        <TimelineElement {...props} defaultOpen />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(
      /rent listed in your rent history increased/
    );
    expect(container.textContent).toMatch(
      /Possible explanations for the large rent increase/
    );
    expect(container.textContent).not.toMatch(/still rent stabilized/);
  });

  it("gates PosthstpaChargeJustificationList tax bullet on program", async () => {
    const { PosthstpaChargeJustificationList } = await import(
      "./copy/paragraphs/PosthstpaChargeJustificationList"
    );

    const { rerender, container } = render(
      <I18nProvider i18n={i18n}>
        <PosthstpaChargeJustificationList />
      </I18nProvider>
    );

    expect(container.textContent).not.toMatch(taxCopyPattern);

    rerender(
      <I18nProvider i18n={i18n}>
        <PosthstpaChargeJustificationList program="421a" />
      </I18nProvider>
    );

    expect(container.textContent).toMatch(taxCopyPattern);
  });
});
