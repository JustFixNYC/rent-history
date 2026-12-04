import { requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";
import type { TimelineComposerContext } from "./compose/types";

export type IncreaseNoViolPrehstpaFields = {
  findingYear: number;
  previousYear: number;
  previousRent: number;
  legalRent: number;
  maxRent: number;
  leaseTerm: string;
  unexplainedAmount: number;
  previousTenancyYears: number;
  vacancyLongevityBonusPct: number;
  rentAfterBonus: number;
  longevityAmount: number | null | undefined;
};

export function getIncreaseNoViolPrehstpaFields(
  data: TimelineElementData,
  context: TimelineComposerContext
): IncreaseNoViolPrehstpaFields {
  const findingYear = context.findingYear;

  return {
    findingYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    legalRent: requireTimelineField(data.legal_rent, "legal_rent"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
    unexplainedAmount: requireTimelineField(
      data.unexplained_amount,
      "unexplained_amount"
    ),
    previousTenancyYears: requireTimelineField(
      data.previous_tenancy_years,
      "previous_tenancy_years"
    ),
    vacancyLongevityBonusPct: requireTimelineField(
      data.vacancy_longevity_bonus_pct,
      "vacancy_longevity_bonus_pct"
    ),
    rentAfterBonus: requireTimelineField(
      data.rent_after_bonus,
      "rent_after_bonus"
    ),
    longevityAmount: data.longevity_amount,
  };
}
