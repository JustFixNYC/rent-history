import { msg } from "@lingui/core/macro";
import type { MessageDescriptor } from "@lingui/core";

import { getProgressValue, type ProgressValue } from "./analysisFlow";

export const SAMPLE_DATA_FLOW_STEP_IDS = [
  "sample-data-choose",
  "sample-data-preview",
  "findings-overview",
  "findings-review",
  "report",
] as const;

export type SampleDataFlowStepId = (typeof SAMPLE_DATA_FLOW_STEP_IDS)[number];

export type SampleDataFlowStep = {
  stepId: SampleDataFlowStepId;
  title: MessageDescriptor;
  showStepNumber: boolean;
};

export const SAMPLE_DATA_FLOW_STEPS: readonly SampleDataFlowStep[] = [
  {
    stepId: "sample-data-choose",
    title: msg`Choose sample scenario`,
    showStepNumber: true,
  },
  {
    stepId: "sample-data-preview",
    title: msg`Preview sample data`,
    showStepNumber: true,
  },
  {
    stepId: "findings-overview",
    title: msg`What we found`,
    showStepNumber: true,
  },
  {
    stepId: "findings-review",
    title: msg`Review`,
    showStepNumber: true,
  },
  {
    stepId: "report",
    title: msg`Analysis complete`,
    showStepNumber: false,
  },
];

export function getSampleDataFlowStep(
  stepId: SampleDataFlowStepId
): SampleDataFlowStep {
  const step = SAMPLE_DATA_FLOW_STEPS.find((entry) => entry.stepId === stepId);
  if (!step) {
    throw new Error(`Unknown sample data flow step: ${stepId}`);
  }
  return step;
}

export function getSampleDataFlowProgress(
  stepId: SampleDataFlowStepId
): ProgressValue {
  if (stepId === "report") {
    return { value: 100, max: 100 };
  }

  const stepIndex = SAMPLE_DATA_FLOW_STEPS.findIndex(
    (entry) => entry.stepId === stepId
  );

  return getProgressValue({
    stepIndex,
    stepCount: SAMPLE_DATA_FLOW_STEPS.length,
  });
}
