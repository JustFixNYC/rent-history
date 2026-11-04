import type { TimelineElementData } from "../../types";
import { NonregEndNewTenantOverchargeImplications } from "../implications/implications";
import { getNonregEndOverchargeFields } from "../nonregOverchargeFields";
import { NonregEndPosthstpaOverchargeEvidence } from "../paragraphs/NonregEndPosthstpaOverchargeEvidence";
import { NonregEndOverchargeTitle } from "../titles/titles";
import type { TimelineComposerContext, TimelineContent } from "./types";

export function composeNonregEndPrefrentViolPosthstpaOvercharge(
  data: TimelineElementData,
  context: TimelineComposerContext
): TimelineContent {
  const gapStartYear = context.findingYear;
  const fields = getNonregEndOverchargeFields(data, gapStartYear);

  return {
    title: (
      <NonregEndOverchargeTitle
        gapStartYear={fields.gapStartYear}
        previousYear={fields.previousYear}
        rentAnswerYear={fields.rentAnswerYear}
        currentRent={fields.currentRent}
      />
    ),
    description: (
      <NonregEndPosthstpaOverchargeEvidence
        rentStepKind="preferential"
        tenant="same_tenant"
        {...fields}
      />
    ),
    whatThisMeans: <NonregEndNewTenantOverchargeImplications />,
  };
}
