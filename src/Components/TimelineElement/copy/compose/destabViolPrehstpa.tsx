import type { TimelineElementData } from "../../types";
import { getDestabPrehstpaViolFields } from "../destabPrehstpaViolFields";
import { DestabilizationQuestionImplications } from "../implications/implications";
import { DestabPrehstpaViolEvidence } from "../paragraphs/DestabPrehstpaViolEvidence";
import { DestabViolPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabPrehstpaViolFields(data, context);

  return {
    title: <DestabViolPrehstpaTitle year={fields.findingYear} />,
    description: (
      <DestabPrehstpaViolEvidence
        {...fields}
        hrvdNotedOnRegistration={false}
        showOtherExplanations
      />
    ),
    whatThisMeans: <DestabilizationQuestionImplications />,
  };
}
