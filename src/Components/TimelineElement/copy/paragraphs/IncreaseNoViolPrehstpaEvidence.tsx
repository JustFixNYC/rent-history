import { Trans } from "@lingui/react/macro";

import {
  LongevityBonusLink,
  VacancyBonusLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { IncreaseNoViolPrehstpaFields } from "../increaseNoViolPrehstpaFields";
import {
  RentIncreaseFromPriorYearStep,
  StandardAllowableIncreaseStep,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

type IncreaseNoViolPrehstpaEvidenceProps = IncreaseNoViolPrehstpaFields;

const ExplanationEvidenceIntro = () => (
  <p className="timeline-element__copy-paragraph timeline-element__copy-paragraph--intro">
    <Trans id="timeline.copy.increase_no_viol_prehstpa.explanation_intro">
      This section walks through the explanation step-by-step.
    </Trans>
  </p>
);

export const VacancyLongevityPossibleStep = () => (
  <li>
    <Trans id="timeline.copy.increase_no_viol_prehstpa.vacancy_longevity_possible">
      One explanation could be if the landlord used a <VacancyBonusLink /> and a{" "}
      <LongevityBonusLink /> to increase the rent.
    </Trans>
  </li>
);

export const BonusWithLongevityBullet = ({
  findingYear,
  previousTenancyYears,
  vacancyLongevityBonusPct,
  rentAfterBonus,
}: Pick<
  IncreaseNoViolPrehstpaFields,
  | "findingYear"
  | "previousTenancyYears"
  | "vacancyLongevityBonusPct"
  | "rentAfterBonus"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterBonus);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.increase_no_viol_prehstpa.bonus_with_longevity">
          Because there was a change in tenancy in {findingYear}, and the
          previous tenancy lasted {previousTenancyYears} years, the landlord
          could have added a vacancy bonus and a longevity bonus to increase the
          rent by {vacancyLongevityBonusPct}%, bringing the rent to{" "}
          {formattedRent}.
        </Trans>
      </li>
    </ul>
  );
};

export const BonusVacancyOnlyBullets = ({
  findingYear,
  previousTenancyYears,
  vacancyLongevityBonusPct,
  rentAfterBonus,
}: Pick<
  IncreaseNoViolPrehstpaFields,
  | "findingYear"
  | "previousTenancyYears"
  | "vacancyLongevityBonusPct"
  | "rentAfterBonus"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterBonus);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.increase_no_viol_prehstpa.bonus_vacancy_only">
          Because there was a change in tenancy in {findingYear}, the landlord
          could have added a vacancy bonus to increase the rent by another{" "}
          {vacancyLongevityBonusPct}%, bringing the rent to {formattedRent}.
        </Trans>
      </li>
      <li>
        <Trans id="timeline.copy.increase_no_viol_prehstpa.longevity_disqualifier">
          Because the previous tenancy lasted only {previousTenancyYears} years,
          the landlord could not have added a longevity bonus.
        </Trans>
      </li>
    </ul>
  );
};

export const RentWithinAllowedStep = ({
  findingYear,
  legalRent,
}: Pick<IncreaseNoViolPrehstpaFields, "findingYear" | "legalRent">) => {
  const formattedRent = formatTimelineCurrency(legalRent);

  return (
    <li>
      <Trans id="timeline.copy.increase_no_viol_prehstpa.rent_within_allowed">
        The rent listed in your rent history in {findingYear} is {formattedRent}
        , which is equal to, or less than, the amount the landlord could have
        raised the rent to.
      </Trans>
    </li>
  );
};

export const IncreaseNoViolPrehstpaEvidence = ({
  longevityAmount,
  ...fields
}: IncreaseNoViolPrehstpaEvidenceProps) => {
  const includeLongevity = longevityAmount != null;

  return (
    <>
      <ExplanationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <RentIncreaseFromPriorYearStep
          previousYear={fields.previousYear}
          findingYear={fields.findingYear}
          previousRent={fields.previousRent}
          currentRent={fields.legalRent}
          rentKind="legal"
        />
        <StandardAllowableIncreaseStep
          findingYear={fields.findingYear}
          leaseTerm={fields.leaseTerm}
          maxRent={fields.maxRent}
          rentKind="legal"
        />
        <UnexplainedAmountStep unexplainedAmount={fields.unexplainedAmount} />
        <VacancyLongevityPossibleStep />
      </ol>
      {includeLongevity ? (
        <BonusWithLongevityBullet {...fields} />
      ) : (
        <BonusVacancyOnlyBullets {...fields} />
      )}
      <ol className="timeline-element__ordered-list">
        <RentWithinAllowedStep
          findingYear={fields.findingYear}
          legalRent={fields.legalRent}
        />
      </ol>
    </>
  );
};
