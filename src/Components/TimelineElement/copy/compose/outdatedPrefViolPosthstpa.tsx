import type { TimelineElementData } from "../../types";
import { composeOutdatedPrefViolPosthstpaFinding } from "./outdatedPrefViolPosthstpaShared";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeOutdatedPrefViolPosthstpa(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  return composeOutdatedPrefViolPosthstpaFinding(data, context);
}
