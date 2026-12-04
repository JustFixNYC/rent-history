import type { TimelineElementData } from "../../types";
import { composeOutdatedViolShared } from "./outdatedViolShared";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeOutdatedPrefViolPosthstpaNewTenant(
  data: TimelineElementData,
  _context: TimelineComposerContext
): TimelineContent {
  return composeOutdatedViolShared(data, {
    era: "posthstpa",
    tenant: "new_tenant",
    rentKind: "legal",
  });
}
