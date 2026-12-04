import { getProgressValue, type ProgressValue } from "./analysisFlow";

export const SAMPLE_DATA_FLOW_STEP_IDS = [
  "sample-data-choose",
  "findings-overview",
  "findings-review",
  "report",
] as const;

export type SampleDataFlowStepId = (typeof SAMPLE_DATA_FLOW_STEP_IDS)[number];

export type SampleDataFlowStep = {
  stepId: SampleDataFlowStepId;
  title: string;
  showStepNumber: boolean;
};

export const SAMPLE_DATA_FLOW_STEPS: readonly SampleDataFlowStep[] = [
  {
    stepId: "sample-data-choose",
    title: "Choose sample scenario",
    showStepNumber: true,
  },
  {
    stepId: "findings-overview",
    title: "What we found",
    showStepNumber: true,
  },
  {
    stepId: "findings-review",
    title: "Review",
    showStepNumber: true,
  },
  {
    stepId: "report",
    title: "Analysis complete",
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
