import type { TimelineElementData } from "../../types";
import { DestabilizationQuestionImplications } from "../implications/implications";
import { DestabViolPosthstpaEvidence } from "../paragraphs/DestabViolPosthstpaEvidence";
import { DestabViolPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabViolPosthstpa(
  _data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const findingYear = context.findingYear;

  return {
    title: <DestabViolPosthstpaTitle year={findingYear} />,
    description: <DestabViolPosthstpaEvidence findingYear={findingYear} />,
    whatThisMeans: <DestabilizationQuestionImplications />,
  };
}
