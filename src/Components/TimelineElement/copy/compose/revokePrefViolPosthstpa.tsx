import { requireTimelineField } from "../../format";
import type { TimelineElementData } from "../../types";
import { RevokePrefPosthstpaImplications } from "../implications/implications";
import {
  PosthstpaViolationEvidenceIntro,
  RevokePrefRentTransitionStep,
  RevokePrefTenancyChangeStep,
  StandardAllowableIncreaseStep,
  UnexplainedAmountStep,
} from "../paragraphs/PosthstpaIncreaseViolationEvidence";
import { RevokePrefViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeRevokePrefViolPosthstpa(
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
  const unexplainedAmount = requireTimelineField(
    data.unexplained_amount,
    "unexplained_amount"
  );
  const leaseTerm = requireTimelineField(data.lease_term, "lease_term");

  return {
    title: <RevokePrefViolPosthstpaTitle findingYear={findingYear} />,
    description: (
      <>
        <PosthstpaViolationEvidenceIntro />
        <ol className="timeline-element__ordered-list">
          <RevokePrefRentTransitionStep
            previousYear={previousYear}
            findingYear={findingYear}
            prefRent={prefRent}
            legalRent={legalRent}
          />
          <StandardAllowableIncreaseStep
            rentKind="preferential"
            findingYear={findingYear}
            leaseTerm={leaseTerm}
            maxRent={maxRent}
          />
          <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
          <RevokePrefTenancyChangeStep
            previousYear={previousYear}
            findingYear={findingYear}
            maxRent={maxRent}
          />
        </ol>
      </>
    ),
    whatThisMeans: <RevokePrefPosthstpaImplications />,
  };
}
