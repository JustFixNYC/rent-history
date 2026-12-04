import { requireTimelineField } from "../../format";
import type { TimelineElementData } from "../../types";
import { IncreasePrefNoViolPosthstpaEvidence } from "../paragraphs/PosthstpaIncreaseNoViolEvidence";
import { IncreasePrefNoViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeIncreasePrefNoViolPosthstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const findingYear = context.findingYear;
  const previousYear = requireTimelineField(
    data.previous_year,
    "previous_year"
  );
  const previousRent = requireTimelineField(
    data.previous_rent,
    "previous_rent"
  );
  const prefRent = requireTimelineField(data.pref_rent, "pref_rent");
  const maxRent = requireTimelineField(data.max_rent, "max_rent");
  const unexplainedAmount = requireTimelineField(
    data.unexplained_amount,
    "unexplained_amount"
  );
  const leaseTerm = requireTimelineField(data.lease_term, "lease_term");

  return {
    title: (
      <IncreasePrefNoViolPosthstpaTitle
        previousYear={previousYear}
        findingYear={findingYear}
      />
    ),
    description: (
      <IncreasePrefNoViolPosthstpaEvidence
        previousYear={previousYear}
        findingYear={findingYear}
        previousRent={previousRent}
        prefRent={prefRent}
        maxRent={maxRent}
        unexplainedAmount={unexplainedAmount}
        leaseTerm={leaseTerm}
      />
    ),
  };
}
