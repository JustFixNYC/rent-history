import { timelineComposers } from "./copy/compose/registry";
import type { TimelineFindingType, TimelineItem } from "./types";

const PRESENT_YEAR = 2026;

/**
 * Static mock timeline findings for `/dev` preview.
 * Replace with API response in a follow-up.
 */
export const mockTimelineElements: TimelineItem[] = [
  {
    type: "destab__viol__prehstpa",
    year: 2000,
    pills: ["violation", "destabilized"],
    data: {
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
  },
  {
    type: "destab__hrvd__viol__prehstpa",
    year: 2000,
    pills: ["violation", "destabilized"],
    data: {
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
  },
  {
    type: "destab__no_viol__prehstpa",
    year: 2000,
    pills: ["destabilized"],
    data: {
      previous_year: 1999,
      previous_rent: 1200,
      hrvd_amount: 2500,
      max_rent: 1512,
      lease_term: "1-year",
      unexplained_amount: 988,
      previous_tenancy_years: 8,
      vacancy_longevity_bonus_pct: 26,
      rent_after_bonus: 1512,
      longevity_amount: 72,
    },
  },
  {
    type: "destab__no_viol__prev_overcharge__prehstpa",
    year: 2010,
    pills: ["destabilized"],
    data: {
      previous_year: 1999,
      previous_rent: 1200,
      hrvd_amount: 2500,
      max_rent: 1512,
      lease_term: "1-year",
      unexplained_amount: 988,
      previous_tenancy_years: 8,
      vacancy_longevity_bonus_pct: 26,
      rent_after_bonus: 1512,
      longevity_amount: 72,
    },
  },
  {
    type: "destab__hrvd__no_viol__prehstpa",
    year: 2000,
    pills: ["destabilized"],
    data: {
      previous_year: 1999,
      previous_rent: 1200,
      hrvd_amount: 2500,
      max_rent: 1512,
      lease_term: "1-year",
      unexplained_amount: 988,
      previous_tenancy_years: 8,
      vacancy_longevity_bonus_pct: 26,
      rent_after_bonus: 1512,
      longevity_amount: 72,
    },
  },
  {
    type: "destab__no_viol__hrvd__prev_overcharge__prehstpa",
    year: 2010,
    pills: ["destabilized"],
    data: {
      previous_year: 1999,
      previous_rent: 1200,
      hrvd_amount: 2500,
      max_rent: 1512,
      lease_term: "1-year",
      unexplained_amount: 988,
      previous_tenancy_years: 8,
      vacancy_longevity_bonus_pct: 26,
      rent_after_bonus: 1512,
      longevity_amount: 72,
      prior_overcharge_violation_year: 2005,
    },
  },
  {
    type: "destab__viol__posthstpa",
    year: 2021,
    pills: ["violation", "destabilized"],
    data: {},
  },
  {
    type: "nonreg__viol__prehstpa__new_tenant",
    year: 2000,
    pills: ["violation", "missing_registration"],
    data: {
      program: "421a",
    },
  },
  {
    type: "nonreg__viol__prehstpa__same_tenant",
    year: 2000,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 1999,
      current_year: PRESENT_YEAR,
      legal_rent: 1100,
      current_rent: 2800,
      max_rent: 2100,
    },
  },
  {
    type: "nonreg__no_viol__same_tenant",
    year: 2000,
    pills: ["missing_registration", "currently_stabilized"],
    data: {
      previous_year: 1999,
      current_year: PRESENT_YEAR,
      legal_rent: 1100,
      current_rent: 2000,
      max_rent: 2100,
    },
  },
  {
    type: "increase__viol__prehstpa",
    year: 2000,
    pills: ["violation"],
    data: {
      previous_year: 1999,
      previous_rent: 1100,
      legal_rent: 1500,
      vacancy_amount: 220,
      longevity_amount: 66,
      max_rent: 1386,
      iai_amount: 5000,
    },
  },
  {
    type: "increase__no_viol__prehstpa",
    year: 2000,
    pills: [],
    data: {
      previous_year: 1999,
      previous_rent: 1100,
      legal_rent: 1300,
      max_rent: 1386,
      lease_term: "1-year",
      unexplained_amount: 186,
      previous_tenancy_years: 8,
      vacancy_longevity_bonus_pct: 26,
      rent_after_bonus: 1300,
      longevity_amount: 66,
    },
  },
  {
    type: "nonreg__viol__posthstpa__new_tenant",
    year: 2021,
    pills: ["violation", "missing_registration"],
    data: {
      program: "j51",
    },
  },
  {
    type: "nonreg__viol__posthstpa__overcharge",
    year: 2021,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 2020,
      current_year: PRESENT_YEAR,
      legal_rent: 1800,
      current_rent: 3200,
      max_rent: 2500,
      program: "421a",
    },
  },
  {
    type: "nonreg__no_viol__posthstpa",
    year: 2021,
    pills: ["missing_registration", "currently_stabilized"],
    data: {
      previous_year: 2020,
      current_year: PRESENT_YEAR,
      legal_rent: 1800,
      current_rent: 2400,
      max_rent: 2500,
    },
  },
  {
    type: "increase_legal__viol__posthstpa",
    year: 2022,
    pills: ["violation"],
    data: {
      previous_year: 2021,
      previous_rent: 2500,
      legal_rent: 2800,
      max_rent: 2581,
      unexplained_amount: 219,
      iai_amount: 8000,
      lease_term: "1-year",
    },
  },
  {
    type: "increase_pref__viol__posthstpa",
    year: 2022,
    pills: ["violation"],
    data: {
      previous_year: 2021,
      previous_rent: 2300,
      pref_rent: 2600,
      max_rent: 2375,
      unexplained_amount: 225,
      iai_amount: 6000,
      lease_term: "1-year",
    },
  },
  {
    type: "increase_pref__no_viol__posthstpa",
    year: 2022,
    pills: [],
    data: {
      previous_year: 2021,
      previous_rent: 2100,
      pref_rent: 2350,
      max_rent: 2375,
      unexplained_amount: 250,
      lease_term: "1-year",
    },
  },
  {
    type: "revoke_pref__viol__posthstpa",
    year: 2022,
    pills: ["violation"],
    data: {
      previous_year: 2021,
      pref_rent: 2100,
      legal_rent: 2800,
      max_rent: 2165,
      unexplained_amount: 635,
      lease_term: "1-year",
    },
  },
  {
    type: "revoke_pref__no_viol__posthstpa",
    year: 2022,
    pills: [],
    data: {
      previous_year: 2021,
      pref_rent: 2100,
      legal_rent: 2750,
      max_rent: 2165,
      lease_term: "1-year",
    },
  },
  {
    type: "pref_421a__viol",
    year: 2021,
    pills: ["violation"],
    data: {
      program_start_year: 2021,
      legal_rent: 3000,
      pref_rent: 2500,
    },
  },
  {
    type: "missing_reg",
    year: 2000,
    end_year: 2004,
    pills: ["missing_registration"],
    data: {},
  },
  {
    type: "temp_exemption",
    year: 2000,
    pills: ["temporary_exemption"],
    data: {},
  },
  {
    type: "still_stab",
    year: PRESENT_YEAR,
    pills: ["currently_stabilized"],
    data: {},
  },
  {
    type: "destab__sub_rehab__posthstpa",
    year: 2021,
    pills: ["destabilized"],
    data: {},
  },
  {
    type: "no_finding",
    year: PRESENT_YEAR,
    pills: [],
    data: {},
  },
  {
    type: "outdated__viol__prehstpa",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2015,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1100,
      current_rent: 2800,
      max_rent: 1650,
      unexplained_amount: 1150,
      lease_term: "1-year",
    },
  },
  {
    type: "outdated__viol__prehstpa__new_tenant",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2015,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1100,
      current_rent: 2800,
      max_rent: 1650,
      unexplained_amount: 1150,
      lease_term: "1-year",
    },
  },
  {
    type: "outdated__viol__posthstpa",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2020,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1800,
      current_rent: 3200,
      max_rent: 2200,
      unexplained_amount: 1000,
      lease_term: "1-year",
    },
  },
  {
    type: "outdated_pref__viol__posthstpa",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2020,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1600,
      current_rent: 2900,
      max_rent: 2100,
      unexplained_amount: 800,
      lease_term: "1-year",
    },
  },
  {
    type: "outdated_pref__viol__posthstpa__new_tenant",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2020,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1800,
      current_rent: 3200,
      max_rent: 2200,
      unexplained_amount: 1000,
      lease_term: "1-year",
    },
  },
  {
    type: "expiredlease__viol",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      year_last_registered: 2020,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      previous_rent: 1600,
      current_rent: 2900,
      max_rent: 2100,
      unexplained_amount: 800,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_middle__viol__prehstpa__overcharge",
    year: 2000,
    end_year: 2003,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 1999,
      previous_rent: 900,
      legal_rent: 1400,
      max_rent: 1100,
      unexplained_amount: 300,
      lease_term: "1-year",
      vacancy_bonus_confirmed: false,
    },
  },
  {
    type: "nonreg_middle__viol__posthstpa__overcharge",
    year: 2021,
    end_year: 2024,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      legal_rent: 3200,
      max_rent: 2500,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_middle__prehstpa",
    year: 2000,
    end_year: 2003,
    pills: ["missing_registration"],
    data: {
      previous_year: 1999,
      previous_rent: 900,
      legal_rent: 1050,
      max_rent: 1100,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end",
    year: 2000,
    end_year: 2023,
    pills: ["missing_registration"],
    data: {},
  },
  {
    type: "nonreg_end__prehstpa",
    year: 2000,
    pills: ["missing_registration"],
    data: {
      previous_year: 1999,
      previous_rent: 900,
      current_rent: 2000,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2100,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_middle__posthstpa",
    year: 2021,
    end_year: 2024,
    pills: ["missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      legal_rent: 2200,
      max_rent: 2300,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end__posthstpa",
    year: 2021,
    pills: ["missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      current_rent: 2200,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2300,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end__prefrent__posthstpa",
    year: 2021,
    pills: ["missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1700,
      current_rent: 2100,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2300,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end__viol__prehstpa__overcharge",
    year: 2000,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 1999,
      previous_rent: 900,
      current_rent: 2800,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2100,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end__viol__prehstpa__overcharge__new_tenant",
    year: 2000,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 1999,
      previous_rent: 900,
      current_rent: 2800,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2100,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end_prefrent__viol__posthstpa__overcharge",
    year: 2021,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      current_rent: 3200,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2500,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end_prefrent__viol__posthstpa__overcharge__new_tenant",
    year: 2021,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      current_rent: 3200,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2500,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "nonreg_end_legal__viol__posthstpa__overcharge",
    year: 2021,
    pills: ["violation", "missing_registration"],
    data: {
      previous_year: 2020,
      previous_rent: 1800,
      current_rent: 3200,
      current_rent_date: "2026-03-15T12:00:00.000Z",
      max_rent: 2500,
      unexplained_amount: 700,
      lease_term: "1-year",
    },
  },
  {
    type: "mismatch__viol",
    year: PRESENT_YEAR,
    pills: ["violation"],
    data: {
      current_rent_date: "2026-03-15T12:00:00.000Z",
      legal_rent: 2100,
      current_rent: 2500,
    },
  },
];

/** All finding types represented in mock data (for dev preview smoke checks). */
export const mockTimelineFindingTypes: TimelineFindingType[] =
  mockTimelineElements.map((item) => item.type);

/** Registry order — source of truth for every timeline finding type. */
export const allTimelineFindingTypes = Object.keys(
  timelineComposers
) as TimelineFindingType[];

const LONGEVITY_OPTIONAL_TYPES: TimelineFindingType[] = [
  "destab__viol__prehstpa",
  "destab__hrvd__viol__prehstpa",
  "destab__hrvd__no_viol__prehstpa",
  "destab__no_viol__prehstpa",
  "destab__no_viol__prev_overcharge__prehstpa",
  "destab__no_viol__hrvd__prev_overcharge__prehstpa",
  "increase__viol__prehstpa",
  "increase__no_viol__prehstpa",
];

const PROGRAM_OPTIONAL_TYPES: TimelineFindingType[] = [
  "destab__viol__posthstpa",
  "nonreg__viol__prehstpa__new_tenant",
  "nonreg__viol__posthstpa__new_tenant",
  "nonreg__viol__posthstpa__overcharge",
];

const IAI_NOTED_VARIANT_TYPES: TimelineFindingType[] = [
  "increase_legal__viol__posthstpa",
  "increase_pref__viol__posthstpa",
];

/** Clone mock item and ensure optional paragraphs render in the type catalog. */
const VACANCY_VARIANT_TYPES: TimelineFindingType[] = [
  "nonreg_middle__viol__prehstpa__overcharge",
];

export function getCatalogMockTimelineItem(
  type: TimelineFindingType,
  variantId?:
    | "iai_noted"
    | "vacancy_confirmed"
    | "vacancy_not_confirmed"
    | "longevity_absent"
): TimelineItem {
  const base = mockTimelineElements.find((item) => item.type === type);
  if (base == null) {
    throw new Error(`No mock timeline item for type: ${type}`);
  }

  const data = { ...base.data };

  if (
    LONGEVITY_OPTIONAL_TYPES.includes(type) &&
    data.longevity_amount == null &&
    variantId !== "longevity_absent"
  ) {
    data.longevity_amount = 66;
  }

  if (
    variantId === "longevity_absent" &&
    (type === "destab__viol__prehstpa" ||
      type === "destab__hrvd__viol__prehstpa" ||
      type === "destab__hrvd__no_viol__prehstpa" ||
      type === "destab__no_viol__prehstpa" ||
      type === "destab__no_viol__prev_overcharge__prehstpa" ||
      type === "destab__no_viol__hrvd__prev_overcharge__prehstpa" ||
      type === "increase__no_viol__prehstpa")
  ) {
    data.longevity_amount = null;
    data.previous_tenancy_years = 2;
    data.vacancy_longevity_bonus_pct = 20;
    data.rent_after_bonus =
      type === "increase__no_viol__prehstpa" ? 1300 : 1440;
  }

  if (PROGRAM_OPTIONAL_TYPES.includes(type) && data.program == null) {
    data.program = "421a";
  }

  if (variantId === "iai_noted" && IAI_NOTED_VARIANT_TYPES.includes(type)) {
    data.iai_noted_on_document = true;
  }

  if (VACANCY_VARIANT_TYPES.includes(type)) {
    if (variantId === "vacancy_confirmed") {
      data.vacancy_bonus_confirmed = true;
      data.tenancy_change_year = 2000;
      data.rgb_increase_percentage = 20;
      data.rent_after_vacancy = 1080;
    } else if (variantId === "vacancy_not_confirmed") {
      data.vacancy_bonus_confirmed = false;
    }
  }

  return { ...base, data };
}
