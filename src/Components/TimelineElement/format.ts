import type { TimelineTaxExemptionProgram } from "./types";

export function showTaxExemptionProgramCopy(
  program?: TimelineTaxExemptionProgram | null
): boolean {
  return program === "421a" || program === "j51";
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatTimelineCurrency = (amount: number): string =>
  currencyFormatter.format(amount);

/**
 * Assert a timeline data field is present. Throws when missing so composers
 * fail loudly in development rather than rendering incomplete copy.
 */
export function requireTimelineField<T>(
  value: T | undefined | null,
  fieldName: string
): T {
  if (value === undefined || value === null) {
    throw new Error(`Timeline copy missing required data field: ${fieldName}`);
  }
  return value;
}

/** Calendar year from RhHistory `current_rent_date` for outdated timeline copy. */
export function getRentAnswerYear(currentRentDate: string): number {
  const parsed = Date.parse(currentRentDate);
  if (Number.isNaN(parsed)) {
    throw new Error(
      "Timeline copy invalid data field: current_rent_date (unparseable date)"
    );
  }
  return new Date(parsed).getFullYear();
}
