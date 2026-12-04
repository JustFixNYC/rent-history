import { requireTimelineField } from "../../format";
import type { TimelineElementData } from "../../types";
import { NonregEndRhEndsImplications } from "../implications/implications";
import { NonregEndRhEndsEvidence } from "../paragraphs/NonregEndRhEndsEvidence";
import { NonregEndPrehstpaTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregEnd(
  _data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const gapStartYear = context.findingYear;
  const dataEndYear = requireTimelineField(context.endYear, "end_year");

  return {
    title: <NonregEndPrehstpaTitle gapStartYear={gapStartYear} />,
    description: (
      <NonregEndRhEndsEvidence
        gapStartYear={gapStartYear}
        dataEndYear={dataEndYear}
      />
    ),
    whatThisMeans: <NonregEndRhEndsImplications />,
  };
}
