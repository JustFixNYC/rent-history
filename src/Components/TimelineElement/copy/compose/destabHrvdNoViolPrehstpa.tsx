import type { TimelineElementData } from "../../types";
import { getDestabNoViolPrehstpaFields } from "../destabNoViolPrehstpaFields";
import { DestabHrvdNoViolPrehstpaEvidence } from "../paragraphs/DestabHrvdNoViolPrehstpaEvidence";
import { DestabHrvdNoViolPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabHrvdNoViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabNoViolPrehstpaFields(data, context);

  return {
    title: <DestabHrvdNoViolPrehstpaTitle findingYear={fields.findingYear} />,
    description: <DestabHrvdNoViolPrehstpaEvidence {...fields} />,
  };
}
