import { getRentAnswerYear, requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";

export type OutdatedViolFields = {
  yearLastRegistered: number;
  rentAnswerYear: number;
  previousRent: number;
  currentRent: number;
  maxRent: number;
  unexplainedAmount: number;
  leaseTerm: string;
};

export function getOutdatedViolFields(
  data: TimelineElementData
): OutdatedViolFields {
  const yearLastRegistered = requireTimelineField(
    data.year_last_registered,
    "year_last_registered"
  );
  const currentRentDate = requireTimelineField(
    data.current_rent_date,
    "current_rent_date"
  );
  return {
    yearLastRegistered,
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
