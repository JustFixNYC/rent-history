import type { TimelineElementData } from "../../types";
import { getNonregMiddlePrehstpaFields } from "../nonregOverchargeFields";
import { NonregMiddlePrehstpaEvidence } from "../paragraphs/NonregMiddlePrehstpaEvidence";
import { NonregMiddlePrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregMiddlePrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getNonregMiddlePrehstpaFields(data, context);

  return {
    title: (
      <NonregMiddlePrehstpaTitle
        gapStartYear={fields.gapStartYear}
        gapEndYear={fields.gapEndYear}
      />
    ),
    description: <NonregMiddlePrehstpaEvidence {...fields} />,
  };
}
