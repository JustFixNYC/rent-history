import { requireTimelineField } from "../../format";
import type { TimelineElementData } from "../../types";
import { RevokePrefNoViolPosthstpaEvidence } from "../paragraphs/PosthstpaIncreaseNoViolEvidence";
import { RevokePrefNoViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeRevokePrefNoViolPosthstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const findingYear = context.findingYear;
  const previousYear = requireTimelineField(
    data.previous_year,
    "previous_year"
  );
  const prefRent = requireTimelineField(data.pref_rent, "pref_rent");
  const legalRent = requireTimelineField(data.legal_rent, "legal_rent");
  const maxRent = requireTimelineField(data.max_rent, "max_rent");
  const leaseTerm = requireTimelineField(data.lease_term, "lease_term");

  return {
    title: <RevokePrefNoViolPosthstpaTitle findingYear={findingYear} />,
    description: (
      <RevokePrefNoViolPosthstpaEvidence
        previousYear={previousYear}
        findingYear={findingYear}
        prefRent={prefRent}
        legalRent={legalRent}
        maxRent={maxRent}
        leaseTerm={leaseTerm}
      />
    ),
  };
}
