import type { TimelineElementData } from "../../types";
import { getDestabPrehstpaViolFields } from "../destabPrehstpaViolFields";
import { DestabilizationQuestionImplications } from "../implications/implications";
import { DestabPrehstpaViolEvidence } from "../paragraphs/DestabPrehstpaViolEvidence";
import { DestabHrvdViolPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabHrvdViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabPrehstpaViolFields(data, context);

  return {
    title: <DestabHrvdViolPrehstpaTitle year={fields.findingYear} />,
    description: (
      <DestabPrehstpaViolEvidence
        {...fields}
        hrvdNotedOnRegistration
        showOtherExplanations={false}
      />
    ),
    whatThisMeans: <DestabilizationQuestionImplications />,
  };
}
