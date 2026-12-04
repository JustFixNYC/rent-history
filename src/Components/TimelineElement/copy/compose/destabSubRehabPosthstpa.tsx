import type { TimelineElementData } from "../../types";
import { DestabSubRehabPosthstpaImplications } from "../implications/implications";
import { DestabSubRehabPosthstpaEvidence } from "../paragraphs/DestabSubRehabPosthstpaEvidence";
import { DestabSubRehabPosthstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeDestabSubRehabPosthstpa(
  _data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const findingYear = context.findingYear;

  return {
    title: <DestabSubRehabPosthstpaTitle year={findingYear} />,
    description: <DestabSubRehabPosthstpaEvidence findingYear={findingYear} />,
    whatThisMeans: <DestabSubRehabPosthstpaImplications />,
  };
}
