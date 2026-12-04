import type { TimelineElementData } from "../../types";
import { getIncreaseViolPrehstpaFields } from "../increaseViolPrehstpaFields";
import { PosthstpaRentIncreaseQuestionImplications } from "../implications/implications";
import { IncreaseViolPrehstpaEvidence } from "../paragraphs/IncreaseViolPrehstpaEvidence";
import { IncreaseLegalViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeIncreaseViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getIncreaseViolPrehstpaFields(data, context);

  return {
    title: (
      <IncreaseLegalViolPosthstpaTitle
        previousYear={fields.previousYear}
        findingYear={fields.findingYear}
      />
    ),
    description: <IncreaseViolPrehstpaEvidence {...fields} />,
    whatThisMeans: <PosthstpaRentIncreaseQuestionImplications />,
  };
}
