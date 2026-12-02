import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import classNames from "classnames";
import { ProgressBar } from "@justfixnyc/component-library";

import {
  SAMPLE_DATA_FLOW_STEPS,
  getSampleDataFlowProgress,
  getSampleDataFlowStep,
  type SampleDataFlowStepId,
} from "./sampleDataFlow";
import "./AnalysisFlowProgress.scss";

export type SampleDataFlowProgressProps = {
  stepId: SampleDataFlowStepId;
  className?: string;
};

export const SampleDataFlowProgress = ({
  stepId,
  className,
}: SampleDataFlowProgressProps) => {
  const { _ } = useLingui();
  const step = getSampleDataFlowStep(stepId);
  const stepIndex = SAMPLE_DATA_FLOW_STEPS.findIndex(
    (entry) => entry.stepId === stepId
  );
  const stepNumber = stepIndex + 1;
  const { value, max } = getSampleDataFlowProgress(stepId);

  const titleText = _(step.title);
  const label = (
    <h1 className="analysis-flow-progress__title">
      {step.showStepNumber ? (
        <Trans>
          Step {stepNumber}: {titleText}
        </Trans>
      ) : (
        titleText
      )}
    </h1>
  );

  return (
    <ProgressBar
      className={classNames("analysis-flow-progress", className)}
      value={value}
      max={max}
      label={label}
      data-testid="sample-data-flow-progress"
      data-step-id={stepId}
    />
  );
};
