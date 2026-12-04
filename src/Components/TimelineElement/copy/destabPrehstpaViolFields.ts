import { requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";
import type { TimelineComposerContext } from "./compose/types";

export type DestabPrehstpaViolFields = {
  findingYear: number;
  previousYear: number;
  previousRent: number;
  hrvdAmount: number;
  maxRent: number;
  leaseTerm: string;
  unexplainedAmount: number;
  iaiAmount: number;
  previousTenancyYears: number;
  vacancyLongevityBonusPct: number;
  rentAfterBonus: number;
  longevityAmount: number | null | undefined;
};

export function getDestabPrehstpaViolFields(
  data: TimelineElementData,
  context: TimelineComposerContext
): DestabPrehstpaViolFields {
  const findingYear = context.findingYear;

  return {
    findingYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    hrvdAmount: requireTimelineField(data.hrvd_amount, "hrvd_amount"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
    unexplainedAmount: requireTimelineField(
      data.unexplained_amount,
      "unexplained_amount"
    ),
    iaiAmount: requireTimelineField(data.iai_amount, "iai_amount"),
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
