import type { TimelineElementData } from "../../types";
import { composeOutdatedViolShared } from "./outdatedViolShared";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeOutdatedViolPrehstpaNewTenant(
  data: TimelineElementData,
  _context: TimelineComposerContext
): TimelineContent {
  return composeOutdatedViolShared(data, {
    era: "prehstpa",
    tenant: "new_tenant",
    rentKind: "legal",
  });
}
