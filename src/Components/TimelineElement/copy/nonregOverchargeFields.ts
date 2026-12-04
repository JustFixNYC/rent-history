import { getRentAnswerYear, requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";
import type { TimelineComposerContext } from "./compose/types";

export type NonregMiddleOverchargeFields = {
  gapStartYear: number;
  gapEndYear: number;
  postGapYear: number;
  previousYear: number;
  previousRent: number;
  postGapRent: number;
  maxRent: number;
  unexplainedAmount: number;
  leaseTerm: string;
  vacancyBonusConfirmed: boolean;
  tenancyChangeYear?: number;
  rgbIncreasePercentage?: number;
  rentAfterVacancy?: number;
};

export function getNonregMiddleOverchargeFields(
  data: TimelineElementData,
  context: TimelineComposerContext,
  options: { includeVacancyBranch: boolean }
): NonregMiddleOverchargeFields {
  const gapStartYear = context.findingYear;
  const gapEndYear = requireTimelineField(context.endYear, "end_year");
  const postGapYear = gapEndYear + 1;

  const fields: NonregMiddleOverchargeFields = {
    gapStartYear,
    gapEndYear,
    postGapYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    postGapRent: requireTimelineField(data.legal_rent, "legal_rent"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    unexplainedAmount: requireTimelineField(
      data.unexplained_amount,
      "unexplained_amount"
    ),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
    vacancyBonusConfirmed: false,
  };

  if (options.includeVacancyBranch) {
    const vacancyBonusConfirmed = requireTimelineField(
      data.vacancy_bonus_confirmed,
      "vacancy_bonus_confirmed"
    );
    fields.vacancyBonusConfirmed = vacancyBonusConfirmed;
    if (vacancyBonusConfirmed) {
      fields.tenancyChangeYear = requireTimelineField(
        data.tenancy_change_year,
        "tenancy_change_year"
      );
      fields.rgbIncreasePercentage = requireTimelineField(
        data.rgb_increase_percentage,
        "rgb_increase_percentage"
      );
      fields.rentAfterVacancy = requireTimelineField(
        data.rent_after_vacancy,
        "rent_after_vacancy"
      );
    }
  }

  return fields;
}

export type NonregEndOverchargeFields = {
  gapStartYear: number;
  previousYear: number;
  rentAnswerYear: number;
  previousRent: number;
  currentRent: number;
  maxRent: number;
  unexplainedAmount: number;
  leaseTerm: string;
};

export function getNonregEndOverchargeFields(
  data: TimelineElementData,
  gapStartYear: number
): NonregEndOverchargeFields {
  const currentRentDate = requireTimelineField(
    data.current_rent_date,
    "current_rent_date"
  );

  return {
    gapStartYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    rentAnswerYear: getRentAnswerYear(currentRentDate),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    currentRent: requireTimelineField(data.current_rent, "current_rent"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    unexplainedAmount: requireTimelineField(
      data.unexplained_amount,
      "unexplained_amount"
    ),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
  };
}

export type NonregMiddlePrehstpaFields = Omit<
  NonregMiddleOverchargeFields,
  | "unexplainedAmount"
  | "vacancyBonusConfirmed"
  | "tenancyChangeYear"
  | "rgbIncreasePercentage"
  | "rentAfterVacancy"
>;

export function getNonregMiddlePrehstpaFields(
  data: TimelineElementData,
  context: TimelineComposerContext
): NonregMiddlePrehstpaFields {
  const gapStartYear = context.findingYear;
  const gapEndYear = requireTimelineField(context.endYear, "end_year");
  const postGapYear = gapEndYear + 1;

  return {
    gapStartYear,
    gapEndYear,
    postGapYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    postGapRent: requireTimelineField(data.legal_rent, "legal_rent"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
  };
}

export type NonregEndPrehstpaFields = Omit<
  NonregEndOverchargeFields,
  "unexplainedAmount"
>;

export function getNonregEndPrehstpaFields(
  data: TimelineElementData,
  gapStartYear: number
): NonregEndPrehstpaFields {
  const currentRentDate = requireTimelineField(
    data.current_rent_date,
    "current_rent_date"
  );

  return {
    gapStartYear,
    previousYear: requireTimelineField(data.previous_year, "previous_year"),
    rentAnswerYear: getRentAnswerYear(currentRentDate),
    previousRent: requireTimelineField(data.previous_rent, "previous_rent"),
    currentRent: requireTimelineField(data.current_rent, "current_rent"),
    maxRent: requireTimelineField(data.max_rent, "max_rent"),
    leaseTerm: requireTimelineField(data.lease_term, "lease_term"),
  };
}
