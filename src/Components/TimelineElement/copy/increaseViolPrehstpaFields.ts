import { requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";
import type { TimelineComposerContext } from "./compose/types";

export function tenancyAllowsVacancyLongevityBonus(
  vacancyAmount: number | undefined
): boolean {
  return vacancyAmount != null && vacancyAmount !== 0;
}

export type IncreaseViolPrehstpaFields = {
  findingYear: number;
  previousYear: number;
  previousRent: number;
  legalRent: number;
  maxRent: number;
  leaseTerm: string;
  unexplainedAmount: number;
  iaiAmount: number;
  iaiNotedOnDocument: boolean;
  tenancyAllowsBonus: boolean;
  previousTenancyYears?: number;
  vacancyLongevityBonusPct?: number;
  rentAfterBonus?: number;
  longevityAmount: number | null | undefined;
};

export function getIncreaseViolPrehstpaFields(
  data: TimelineElementData,
  context: TimelineComposerContext
): IncreaseViolPrehstpaFields {
  const findingYear = context.findingYear;
  const tenancyAllowsBonus = tenancyAllowsVacancyLongevityBonus(
    data.vacancy_amount
  );

  const fields: IncreaseViolPrehstpaFields = {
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
    iaiAmount: requireTimelineField(data.iai_amount, "iai_amount"),
    iaiNotedOnDocument: data.iai_noted_on_document === true,
    tenancyAllowsBonus,
    longevityAmount: data.longevity_amount,
  };

  if (tenancyAllowsBonus) {
    fields.previousTenancyYears = requireTimelineField(
      data.previous_tenancy_years,
      "previous_tenancy_years"
    );
    fields.vacancyLongevityBonusPct = requireTimelineField(
      data.vacancy_longevity_bonus_pct,
      "vacancy_longevity_bonus_pct"
    );
    fields.rentAfterBonus = requireTimelineField(
      data.rent_after_bonus,
      "rent_after_bonus"
    );
  }

  return fields;
}
