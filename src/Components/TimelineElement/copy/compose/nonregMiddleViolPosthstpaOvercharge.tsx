import type { TimelineElementData } from "../../types";
import { PosthstpaRentIncreaseQuestionImplications } from "../implications/implications";
import { getNonregMiddleOverchargeFields } from "../nonregOverchargeFields";
import { NonregMiddleOverchargeEvidence } from "../paragraphs/NonregMiddleOverchargeEvidence";
import { NonregMiddleOverchargeTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregMiddleViolPosthstpaOvercharge(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const fields = getNonregMiddleOverchargeFields(data, context, {
    includeVacancyBranch: false,
  });

  return {
    title: (
      <NonregMiddleOverchargeTitle
        gapStartYear={fields.gapStartYear}
        gapEndYear={fields.gapEndYear}
        previousYear={fields.previousYear}
        postGapYear={fields.postGapYear}
      />
    ),
    description: <NonregMiddleOverchargeEvidence era="posthstpa" {...fields} />,
    whatThisMeans: <PosthstpaRentIncreaseQuestionImplications />,
  };
}
