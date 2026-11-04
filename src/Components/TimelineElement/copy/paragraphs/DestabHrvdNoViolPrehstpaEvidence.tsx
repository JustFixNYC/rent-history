import { Trans } from "@lingui/react/macro";

import { formatTimelineCurrency } from "../../format";
import type { DestabNoViolPrehstpaFields } from "../destabNoViolPrehstpaFields";
import {
  DestabPrehstpaBonusWithLongevityBullet,
  DestabPrehstpaHrvdThresholdStep,
  DestabPrehstpaRentListedStep,
  DestabPrehstpaUnexplainedToThresholdStep,
  DestabPrehstpaVacancyLongevityPossibleStep,
  HrvdNotedIntro,
} from "./DestabPrehstpaViolEvidence";
import { StandardAllowableIncreaseStep } from "./PosthstpaIncreaseViolationEvidence";

type DestabHrvdNoViolPrehstpaEvidenceProps = DestabNoViolPrehstpaFields;

const ExplanationEvidenceIntro = () => (
  <p className="timeline-element__copy-paragraph timeline-element__copy-paragraph--intro">
    <Trans id="timeline.copy.increase_no_viol_prehstpa.explanation_intro">
      This section walks through the explanation step-by-step.
    </Trans>
  </p>
);

const BonusVacancyOnlyBullets = ({
  findingYear,
  previousTenancyYears,
  vacancyLongevityBonusPct,
  rentAfterBonus,
}: Pick<
  DestabNoViolPrehstpaFields,
  | "findingYear"
  | "previousTenancyYears"
  | "vacancyLongevityBonusPct"
  | "rentAfterBonus"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterBonus);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.destab_no_viol_prehstpa.bonus_vacancy_only">
          Because there was a change in tenancy in {findingYear}, the landlord
          could have added a vacancy bonus to increase the rent by another{" "}
          {vacancyLongevityBonusPct}%, bringing the rent to {formattedRent}.
        </Trans>
      </li>
      <li>
        <Trans id="timeline.copy.destab_prehstpa_viol.longevity_disqualifier">
          Because the previous tenancy lasted only {previousTenancyYears} years,
          the landlord could not have added a longevity bonus.
        </Trans>
      </li>
    </ul>
  );
};

const HrvdThresholdMetStep = ({ findingYear }: { findingYear: number }) => (
  <ol className="timeline-element__ordered-list">
    <li>
      <Trans id="timeline.copy.destab_no_viol_prehstpa.hrvd_threshold_met">
        These increases could have brought the rent to the amount needed for
        high rent vacancy destabilization in {findingYear}.
      </Trans>
    </li>
  </ol>
);

export const DestabHrvdNoViolPrehstpaEvidence = ({
  longevityAmount,
  ...fields
}: DestabHrvdNoViolPrehstpaEvidenceProps) => {
  const includeLongevity = longevityAmount != null;

  return (
    <>
      <ExplanationEvidenceIntro />
      <HrvdNotedIntro
        findingYear={fields.findingYear}
        walkthroughLead="appears"
      />
      <ol className="timeline-element__ordered-list">
        <DestabPrehstpaRentListedStep {...fields} />
        <DestabPrehstpaHrvdThresholdStep {...fields} />
        <StandardAllowableIncreaseStep
          findingYear={fields.findingYear}
          leaseTerm={fields.leaseTerm}
          maxRent={fields.maxRent}
          rentKind="legal"
        />
        <DestabPrehstpaUnexplainedToThresholdStep {...fields} />
        <DestabPrehstpaVacancyLongevityPossibleStep />
      </ol>
      {includeLongevity ? (
        <DestabPrehstpaBonusWithLongevityBullet {...fields} />
      ) : (
        <BonusVacancyOnlyBullets {...fields} />
      )}
      <HrvdThresholdMetStep findingYear={fields.findingYear} />
    </>
  );
};
