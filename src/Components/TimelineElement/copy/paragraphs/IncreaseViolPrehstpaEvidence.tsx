import { Trans } from "@lingui/react/macro";

import {
  LongevityBonusLink,
  VacancyBonusLink,
  IaiLink,
} from "../../../GlossaryLink/glossaryTerms";
import type { IncreaseViolPrehstpaFields } from "../increaseViolPrehstpaFields";
import {
  BonusVacancyOnlyBullets,
  BonusWithLongevityBullet,
} from "./IncreaseNoViolPrehstpaEvidence";
import {
  IaiExplanationBullets,
  PosthstpaViolationEvidenceIntro,
  RentIncreaseFromPriorYearStep,
  StandardAllowableIncreaseStep,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

type IncreaseViolPrehstpaEvidenceProps = IncreaseViolPrehstpaFields;

const VacancyLongevityPossibleStep = () => (
  <li>
    <Trans id="timeline.copy.increase_viol_prehstpa.vacancy_longevity_possible">
      One possible explanation could be if the landlord used a{" "}
      <VacancyBonusLink /> and a <LongevityBonusLink /> to increase the rent:
    </Trans>
  </li>
);

const NoTenancyChangeBonusBullet = ({
  findingYear,
}: Pick<IncreaseViolPrehstpaFields, "findingYear">) => (
  <ul className="timeline-element__bullet-list">
    <li>
      <Trans id="timeline.copy.increase_viol_prehstpa.no_tenancy_change_bonus">
        Because there was no change in tenancy in {findingYear}, the landlord
        could not have added a vacancy bonus or longevity bonus.
      </Trans>
    </li>
  </ul>
);

const IncreaseViolPrehstpaIaiLead = ({
  iaiNotedOnDocument,
  findingYear,
  previousYear,
}: Pick<
  IncreaseViolPrehstpaFields,
  "iaiNotedOnDocument" | "findingYear" | "previousYear"
>) => {
  if (iaiNotedOnDocument) {
    return (
      <li>
        <Trans id="timeline.copy.increase_viol_prehstpa.iai_lead.noted">
          Another possible explanation for the large rent increase is if an{" "}
          <IaiLink /> (or &quot;IAI&quot;) appears on your rent history in{" "}
          {findingYear}:
        </Trans>
      </li>
    );
  }

  return (
    <li>
      <Trans id="timeline.copy.increase_viol_prehstpa.iai_lead.default">
        Another possible explanation for the large rent increase is if the
        landlord made <IaiLink /> between {previousYear} and {findingYear}:
      </Trans>
    </li>
  );
};

export const IncreaseViolPrehstpaEvidence = ({
  longevityAmount,
  tenancyAllowsBonus,
  iaiNotedOnDocument,
  ...fields
}: IncreaseViolPrehstpaEvidenceProps) => {
  const includeLongevity =
    tenancyAllowsBonus && longevityAmount != null;
  const bonusFieldProps = {
    findingYear: fields.findingYear,
    previousTenancyYears: fields.previousTenancyYears!,
    vacancyLongevityBonusPct: fields.vacancyLongevityBonusPct!,
    rentAfterBonus: fields.rentAfterBonus!,
  };

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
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
      {tenancyAllowsBonus ? (
        includeLongevity ? (
          <BonusWithLongevityBullet {...bonusFieldProps} />
        ) : (
          <BonusVacancyOnlyBullets {...bonusFieldProps} />
        )
      ) : (
        <NoTenancyChangeBonusBullet findingYear={fields.findingYear} />
      )}
      <ol className="timeline-element__ordered-list">
        <IncreaseViolPrehstpaIaiLead
          iaiNotedOnDocument={iaiNotedOnDocument}
          findingYear={fields.findingYear}
          previousYear={fields.previousYear}
        />
      </ol>
      <IaiExplanationBullets
        unexplainedAmount={fields.unexplainedAmount}
        iaiAmount={fields.iaiAmount}
      />
    </>
  );
};
