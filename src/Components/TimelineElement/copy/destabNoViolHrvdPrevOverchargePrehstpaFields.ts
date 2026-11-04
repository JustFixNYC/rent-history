import { requireTimelineField } from "../format";
import type { TimelineElementData } from "../types";
import type { TimelineComposerContext } from "./compose/types";
import {
  getDestabNoViolPrehstpaFields,
  type DestabNoViolPrehstpaFields,
} from "./destabNoViolPrehstpaFields";

export type DestabNoViolHrvdPrevOverchargePrehstpaFields =
  DestabNoViolPrehstpaFields & {
    priorOverchargeViolationYear: number;
  };

export function getDestabNoViolHrvdPrevOverchargePrehstpaFields(
  data: TimelineElementData,
  context: TimelineComposerContext
): DestabNoViolHrvdPrevOverchargePrehstpaFields {
  return {
    ...getDestabNoViolPrehstpaFields(data, context),
    priorOverchargeViolationYear: requireTimelineField(
      data.prior_overcharge_violation_year,
      "prior_overcharge_violation_year"
    ),
  };
}
