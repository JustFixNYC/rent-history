import { getRentAnswerYear, requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";

export type MismatchViolFields = {
  rentAnswerYear: number;
  legalRent: number;
  currentRent: number;
};

export function getMismatchViolFields(
  data: TimelineElementData
): MismatchViolFields {
  const currentRentDate = requireTimelineField(
    data.current_rent_date,
    "current_rent_date"
  );
  return {
    rentAnswerYear: getRentAnswerYear(currentRentDate),
    legalRent: requireTimelineField(data.legal_rent, "legal_rent"),
    currentRent: requireTimelineField(data.current_rent, "current_rent"),
  };
}
