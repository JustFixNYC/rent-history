import type { TimelineElementData } from "../../types";
import { composeOutdatedViolShared } from "./outdatedViolShared";
import type { TimelineComposerContext, TimelineContent } from "./types";

/** Shared copy for outdated pref post-HSTPA and expired-lease violation (may diverge later). */
export function composeOutdatedPrefViolPosthstpaFinding(
  data: TimelineElementData,
  _context: TimelineComposerContext
): TimelineContent {
  return composeOutdatedViolShared(data, {
    era: "posthstpa",
    tenant: "same_tenant",
    rentKind: "preferential",
  });
}
