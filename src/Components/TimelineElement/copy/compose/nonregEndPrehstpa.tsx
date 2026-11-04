import type { TimelineElementData } from "../../types";
import { getNonregEndPrehstpaFields } from "../nonregOverchargeFields";
import { NonregEndPrehstpaEvidence } from "../paragraphs/NonregEndPrehstpaEvidence";
import { NonregEndPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregEndPrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const gapStartYear = context.findingYear;
  const fields = getNonregEndPrehstpaFields(data, gapStartYear);

  return {
    title: <NonregEndPrehstpaTitle gapStartYear={fields.gapStartYear} />,
    description: <NonregEndPrehstpaEvidence {...fields} />,
  };
}
