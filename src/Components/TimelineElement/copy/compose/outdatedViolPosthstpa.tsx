import type { TimelineElementData } from "../../types";
import { composeOutdatedViolShared } from "./outdatedViolShared";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeOutdatedViolPosthstpa(
  data: TimelineElementData,
  _context: TimelineComposerContext
): TimelineContent {
  return composeOutdatedViolShared(data, {
    era: "posthstpa",
    tenant: "same_tenant",
    rentKind: "legal",
  });
}
