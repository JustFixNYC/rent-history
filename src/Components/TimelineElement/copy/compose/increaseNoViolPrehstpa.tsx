import type { TimelineElementData } from "../../types";
import { getIncreaseNoViolPrehstpaFields } from "../increaseNoViolPrehstpaFields";
import { IncreaseNoViolPrehstpaEvidence } from "../paragraphs/IncreaseNoViolPrehstpaEvidence";
import { IncreaseNoViolPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeIncreaseNoViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getIncreaseNoViolPrehstpaFields(data, context);

  return {
    title: (
      <IncreaseNoViolPrehstpaTitle
        previousYear={fields.previousYear}
        findingYear={fields.findingYear}
      />
    ),
    description: <IncreaseNoViolPrehstpaEvidence {...fields} />,
  };
}
