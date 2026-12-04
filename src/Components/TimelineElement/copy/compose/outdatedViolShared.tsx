import type { TimelineElementData } from "../../types";
import { PosthstpaRentIncreaseQuestionImplications } from "../implications/implications";
import { getOutdatedViolFields } from "../outdatedViolFields";
import {
  OutdatedViolEvidence,
  type OutdatedViolEvidenceVariant,
} from "../paragraphs/OutdatedViolEvidence";
import { OutdatedViolTitle } from "../titles/titles";
import type { TimelineContent } from "./types";

export function composeOutdatedViolShared(
  data: TimelineElementData,
  variant: OutdatedViolEvidenceVariant
): TimelineContent {
  const fields = getOutdatedViolFields(data);

  return {
    title: (
      <OutdatedViolTitle
        yearLastRegistered={fields.yearLastRegistered}
        rentAnswerYear={fields.rentAnswerYear}
        currentRent={fields.currentRent}
      />
    ),
    description: <OutdatedViolEvidence {...variant} {...fields} />,
    whatThisMeans: <PosthstpaRentIncreaseQuestionImplications />,
  };
}
