import type { RhTimelineItem } from "../../../api/account";
import type { TimelineItem } from "../../TimelineElement/types";

export const rhTimelineItemsToTimelineItems = (
  items: RhTimelineItem[]
): TimelineItem[] =>
  items.map((item) => ({
    type: item.type as TimelineItem["type"],
    year: item.year,
    end_year: item.end_year ?? undefined,
    pills: item.pills as TimelineItem["pills"],
    data: (item.data ?? {}) as TimelineItem["data"],
  }));
