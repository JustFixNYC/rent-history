import type { TimelineElementData } from "../../types";
import { getMismatchViolFields } from "../mismatchViolFields";
import { MismatchViolImplications } from "../implications/implications";
import { MismatchViolEvidence } from "../paragraphs/MismatchViolEvidence";
import { MismatchViolTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeMismatchViol(
  data: TimelineElementData,
  _context: TimelineComposerContext
): TimelineContent {
  const fields = getMismatchViolFields(data);

  return {
    title: (
      <MismatchViolTitle
        rentAnswerYear={fields.rentAnswerYear}
        currentRent={fields.currentRent}
      />
    ),
    description: <MismatchViolEvidence {...fields} />,
    whatThisMeans: <MismatchViolImplications />,
  };
}
