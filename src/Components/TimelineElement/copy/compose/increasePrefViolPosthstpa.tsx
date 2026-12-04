import { requireTimelineField } from "../../format";
import type { TimelineElementData } from "../../types";
import { PosthstpaRentIncreaseQuestionImplications } from "../implications/implications";
import {
  IaiExplanationBullets,
  IaiExplanationLead,
  PosthstpaViolationEvidenceIntro,
  PrefTenancyChangeStep,
  RentIncreaseFromPriorYearStep,
  StandardAllowableIncreaseStep,
  UnexplainedAmountStep,
} from "../paragraphs/PosthstpaIncreaseViolationEvidence";
import { IncreasePrefViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeIncreasePrefViolPosthstpa(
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
  const iaiAmount = requireTimelineField(data.iai_amount, "iai_amount");
  const leaseTerm = requireTimelineField(data.lease_term, "lease_term");
  const iaiNotedOnDocument = data.iai_noted_on_document === true;

  return {
    title: (
      <IncreasePrefViolPosthstpaTitle
        previousYear={previousYear}
        findingYear={findingYear}
      />
    ),
    description: (
      <>
        <PosthstpaViolationEvidenceIntro />
        <ol className="timeline-element__ordered-list">
          <RentIncreaseFromPriorYearStep
            rentKind="preferential"
            previousYear={previousYear}
            findingYear={findingYear}
            previousRent={previousRent}
            currentRent={prefRent}
          />
          <StandardAllowableIncreaseStep
            rentKind="preferential"
            findingYear={findingYear}
            leaseTerm={leaseTerm}
            maxRent={maxRent}
          />
          <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
          <PrefTenancyChangeStep
            previousYear={previousYear}
            findingYear={findingYear}
            maxRent={maxRent}
          />
          <IaiExplanationLead
            variant="pref"
            iaiNotedOnDocument={iaiNotedOnDocument}
            findingYear={findingYear}
            previousYear={previousYear}
          />
        </ol>
        <IaiExplanationBullets
          unexplainedAmount={unexplainedAmount}
          iaiAmount={iaiAmount}
        />
      </>
    ),
    whatThisMeans: <PosthstpaRentIncreaseQuestionImplications />,
  };
}
