import type { TimelineElementData } from "../../types";
import { getDestabNoViolPrehstpaFields } from "../destabNoViolPrehstpaFields";
import { DestabNoViolPrehstpaEvidence } from "../paragraphs/DestabNoViolPrehstpaEvidence";
import { DestabNoViolPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabNoViolPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabNoViolPrehstpaFields(data, context);

  return {
    title: <DestabNoViolPrehstpaTitle findingYear={fields.findingYear} />,
    description: <DestabNoViolPrehstpaEvidence {...fields} />,
  };
}
