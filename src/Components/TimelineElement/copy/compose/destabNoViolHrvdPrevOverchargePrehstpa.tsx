import type { TimelineElementData } from "../../types";
import { getDestabNoViolHrvdPrevOverchargePrehstpaFields } from "../destabNoViolHrvdPrevOverchargePrehstpaFields";
import { DestabNoViolHrvdPrevOverchargePrehstpaEvidence } from "../paragraphs/DestabNoViolHrvdPrevOverchargePrehstpaEvidence";
import { DestabNoViolHrvdPrevOverchargePrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabNoViolHrvdPrevOverchargePrehstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getDestabNoViolHrvdPrevOverchargePrehstpaFields(data, context);

  return {
    title: (
      <DestabNoViolHrvdPrevOverchargePrehstpaTitle
        findingYear={fields.findingYear}
      />
    ),
    description: <DestabNoViolHrvdPrevOverchargePrehstpaEvidence {...fields} />,
  };
}
