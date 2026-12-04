import type { TimelineElementData } from "../../types";
import { getNonregEndPrehstpaFields } from "../nonregOverchargeFields";
import { NonregEndPrefrentPosthstpaEvidence } from "../paragraphs/NonregEndPrefrentPosthstpaEvidence";
import { NonregEndPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregEndPrefrentPosthstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const gapStartYear = context.findingYear;
  const fields = getNonregEndPrehstpaFields(data, gapStartYear);

  return {
    title: <NonregEndPrehstpaTitle gapStartYear={fields.gapStartYear} />,
    description: <NonregEndPrefrentPosthstpaEvidence {...fields} />,
  };
}
