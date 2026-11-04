import { Trans } from "@lingui/react/macro";

import { formatTimelineCurrency } from "../../format";
import type { DestabNoViolPrehstpaFields } from "../destabNoViolPrehstpaFields";
import {
  DestabPrehstpaBonusWithLongevityBullet,
  DestabPrehstpaGenericHrvdIntro,
  DestabPrehstpaHrvdThresholdStep,
  DestabPrehstpaRentListedStep,
  DestabPrehstpaUnexplainedToThresholdStep,
  DestabPrehstpaVacancyLongevityPossibleStep,
} from "./DestabPrehstpaViolEvidence";
import { StandardAllowableIncreaseStep } from "./PosthstpaIncreaseViolationEvidence";
import { SectionHeading } from "./SectionHeading";

type DestabNoViolPrevOverchargePrehstpaEvidenceProps =
  DestabNoViolPrehstpaFields;

const PriorViolationsHeading = ({ findingYear }: { findingYear: number }) => (
  <SectionHeading>
    <Trans id="timeline.copy.destab_no_viol_prev_overcharge_prehstpa.prior_violations_heading">
      Potential violations before {findingYear} may affect this destabilization
    </Trans>
  </SectionHeading>
);

const PriorViolationsBody = ({ findingYear }: { findingYear: number }) => (
  <p className="timeline-element__copy-paragraph">
    <Trans id="timeline.copy.destab_no_viol_prev_overcharge_prehstpa.prior_violations_body">
      If the potential violations before this destabilization were not legal,
      the apartment may not have qualified for high rent vacancy destabilization
      in {findingYear}. Any earlier potential violations should be reviewed with
      this destabilization.
    </Trans>
  </p>
);

const WalkthroughSectionHeading = () => (
  <SectionHeading>
    <Trans id="timeline.copy.destab_no_viol_prev_overcharge_prehstpa.walkthrough_heading">
      How the rent may have reached the destabilization rent limit
    </Trans>
  </SectionHeading>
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

export const DestabNoViolPrevOverchargePrehstpaEvidence = ({
  longevityAmount,
  ...fields
}: DestabNoViolPrevOverchargePrehstpaEvidenceProps) => {
  const includeLongevity = longevityAmount != null;

  return (
    <>
      <PriorViolationsHeading findingYear={fields.findingYear} />
      <PriorViolationsBody findingYear={fields.findingYear} />
      <WalkthroughSectionHeading />
      <DestabPrehstpaGenericHrvdIntro />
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
