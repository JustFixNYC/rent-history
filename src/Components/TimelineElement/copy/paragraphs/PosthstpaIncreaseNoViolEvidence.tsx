import { Trans } from "@lingui/react/macro";

import { RentWithinAllowedStep } from "./IncreaseNoViolPrehstpaEvidence";
import {
  NoPrefRentListedStep,
  PrefRentWithinAllowedStep,
  PrefTenancyChangeStep,
  RentIncreaseFromPriorYearStep,
  RevokePrefRentTransitionStep,
  RevokePrefTenancyChangeStep,
  StandardAllowableIncreaseStep,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

const ExplanationEvidenceIntro = () => (
  <p className="timeline-element__copy-paragraph timeline-element__copy-paragraph--intro">
    <Trans id="timeline.copy.increase_no_viol_prehstpa.explanation_intro">
      This section walks through the explanation step-by-step.
    </Trans>
  </p>
);

export type IncreasePrefNoViolPosthstpaEvidenceFields = {
  previousYear: number;
  findingYear: number;
  previousRent: number;
  prefRent: number;
  maxRent: number;
  unexplainedAmount: number;
  leaseTerm: string;
};

export const IncreasePrefNoViolPosthstpaEvidence = ({
  previousYear,
  findingYear,
  previousRent,
  prefRent,
  maxRent,
  unexplainedAmount,
  leaseTerm,
}: IncreasePrefNoViolPosthstpaEvidenceFields) => (
  <>
    <ExplanationEvidenceIntro />
    <ol className="timeline-element__ordered-list">
      <RentIncreaseFromPriorYearStep
        rentKind="preferential"
        previousYear={previousYear}
        findingYear={findingYear}
        previousRent={previousRent}
        currentRent={prefRent}
      />
      <StandardAllowableIncreaseStep
        rentKind="preferential"
        findingYear={findingYear}
        leaseTerm={leaseTerm}
        maxRent={maxRent}
      />
      <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
      <PrefTenancyChangeStep
        previousYear={previousYear}
        findingYear={findingYear}
        maxRent={maxRent}
        tenancyChanged
      />
    </ol>
    <ol className="timeline-element__ordered-list">
      <PrefRentWithinAllowedStep
        findingYear={findingYear}
        prefRent={prefRent}
      />
    </ol>
  </>
);

export type RevokePrefNoViolPosthstpaEvidenceFields = {
  previousYear: number;
  findingYear: number;
  prefRent: number;
  legalRent: number;
  maxRent: number;
  leaseTerm: string;
};

export const RevokePrefNoViolPosthstpaEvidence = ({
  previousYear,
  findingYear,
  prefRent,
  legalRent,
  maxRent,
  leaseTerm,
}: RevokePrefNoViolPosthstpaEvidenceFields) => (
  <>
    <ExplanationEvidenceIntro />
    <ol className="timeline-element__ordered-list">
      <RevokePrefRentTransitionStep
        previousYear={previousYear}
        findingYear={findingYear}
        prefRent={prefRent}
        legalRent={legalRent}
      />
      <NoPrefRentListedStep findingYear={findingYear} />
      <RevokePrefTenancyChangeStep
        previousYear={previousYear}
        findingYear={findingYear}
        maxRent={maxRent}
        tenancyChanged
      />
    </ol>
    <ol className="timeline-element__ordered-list">
      <StandardAllowableIncreaseStep
        rentKind="legal"
        findingYear={findingYear}
        leaseTerm={leaseTerm}
        maxRent={maxRent}
      />
      <RentWithinAllowedStep findingYear={findingYear} legalRent={legalRent} />
    </ol>
  </>
);
