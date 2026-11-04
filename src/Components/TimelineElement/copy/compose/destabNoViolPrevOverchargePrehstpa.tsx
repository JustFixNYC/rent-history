import type { TimelineElementData } from "../../types";
import { getDestabNoViolPrehstpaFields } from "../destabNoViolPrehstpaFields";
import { DestabNoViolPrevOverchargePrehstpaEvidence } from "../paragraphs/DestabNoViolPrevOverchargePrehstpaEvidence";
import { DestabNoViolPrevOverchargePrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabNoViolPrevOverchargePrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabNoViolPrehstpaFields(data, context);

  return {
    title: (
      <DestabNoViolPrevOverchargePrehstpaTitle
        findingYear={fields.findingYear}
      />
    ),
    description: <DestabNoViolPrevOverchargePrehstpaEvidence {...fields} />,
  };
}
