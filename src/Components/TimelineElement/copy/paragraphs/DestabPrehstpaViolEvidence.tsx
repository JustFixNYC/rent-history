import { Trans } from "@lingui/react/macro";

import {
  HrvdLink,
  IaiLink,
  LongevityBonusLink,
  SubstantialRehabLink,
  TaxExemptionProgramsLink,
  VacancyBonusLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { DestabPrehstpaViolFields } from "../destabPrehstpaViolFields";
import {
  IaiExplanationBullets,
  PosthstpaViolationEvidenceIntro,
  StandardAllowableIncreaseStep,
} from "./PosthstpaIncreaseViolationEvidence";

type DestabPrehstpaViolEvidenceProps = DestabPrehstpaViolFields & {
  hrvdNotedOnRegistration: boolean;
  showOtherExplanations: boolean;
};

export const DestabPrehstpaGenericHrvdIntro = () => (
  <p className="timeline-element__copy-paragraph">
    <Trans id="timeline.copy.destab_prehstpa_viol.hrvd_intro.generic">
      Before 2019, apartments were often destabilized through <HrvdLink />,
      which required the rent to reach a certain rent limit. Here, we walk
      through how the rent may have reached that destabilization rent limit:
    </Trans>
  </p>
);

type HrvdNotedIntroProps = {
  findingYear: number;
  walkthroughLead?: "may" | "appears";
};

export const HrvdNotedIntro = ({
  findingYear,
  walkthroughLead = "may",
}: HrvdNotedIntroProps) => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.copy.destab_prehstpa_viol.hrvd_intro.noted">
        Your rent history notes &ldquo;HIGH RENT VACANCY&rdquo; as the reason
        the apartment became exempt from rent stabilization in {findingYear}.
        This refers to <HrvdLink />, which required the rent to reach a certain
        rent limit.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      {walkthroughLead === "appears" ? (
        <Trans id="timeline.copy.destab_prehstpa_viol.hrvd_walkthrough_lead.appears">
          Here, we walk through how the rent appears to have reached that
          destabilization rent limit:
        </Trans>
      ) : (
        <Trans id="timeline.copy.destab_prehstpa_viol.hrvd_walkthrough_lead">
          Here, we walk through how the rent may have reached that
          destabilization rent limit:
        </Trans>
      )}
    </p>
  </>
);

export const DestabPrehstpaRentListedStep = ({
  previousYear,
  previousRent,
}: Pick<DestabPrehstpaViolFields, "previousYear" | "previousRent">) => {
  const formatted = formatTimelineCurrency(previousRent);

  return (
    <li>
      <Trans id="timeline.copy.destab_prehstpa_viol.rent_listed">
        The rent listed in your rent history in {previousYear} was {formatted}.
      </Trans>
    </li>
  );
};

export const DestabPrehstpaHrvdThresholdStep = ({
  findingYear,
  hrvdAmount,
}: Pick<DestabPrehstpaViolFields, "findingYear" | "hrvdAmount">) => {
  const formatted = formatTimelineCurrency(hrvdAmount);

  return (
    <li>
      <Trans id="timeline.copy.destab_prehstpa_viol.hrvd_threshold">
        To destabilize the apartment in {findingYear} using high rent vacancy
        destabilization, the rent would have needed to reach {formatted}.
      </Trans>
    </li>
  );
};

export const DestabPrehstpaUnexplainedToThresholdStep = ({
  unexplainedAmount,
}: Pick<DestabPrehstpaViolFields, "unexplainedAmount">) => {
  const formatted = formatTimelineCurrency(unexplainedAmount);

  return (
    <li>
      <Trans id="timeline.copy.destab_prehstpa_viol.unexplained_to_threshold">
        That means the rent would have needed to increase by an additional{" "}
        {formatted} to have reached the destabilization rent limit.
      </Trans>
    </li>
  );
};

export const DestabPrehstpaVacancyLongevityPossibleStep = () => (
  <li>
    <Trans id="timeline.copy.destab_prehstpa_viol.vacancy_longevity_possible">
      One way the rent increase could have reached the destabilization rent
      limit could be if the landlord used a <VacancyBonusLink /> and a{" "}
      <LongevityBonusLink /> to increase the rent:
    </Trans>
  </li>
);

export const DestabPrehstpaBonusWithLongevityBullet = ({
  findingYear,
  previousTenancyYears,
  vacancyLongevityBonusPct,
  rentAfterBonus,
}: Pick<
  DestabPrehstpaViolFields,
  | "findingYear"
  | "previousTenancyYears"
  | "vacancyLongevityBonusPct"
  | "rentAfterBonus"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterBonus);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.destab_prehstpa_viol.bonus_with_longevity">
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

const BonusVacancyOnlyBullets = ({
  findingYear,
  previousTenancyYears,
  vacancyLongevityBonusPct,
  rentAfterBonus,
}: Pick<
  DestabPrehstpaViolFields,
  | "findingYear"
  | "previousTenancyYears"
  | "vacancyLongevityBonusPct"
  | "rentAfterBonus"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterBonus);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.destab_prehstpa_viol.bonus_vacancy_only">
          Because there was a change in tenancy in {findingYear}, the landlord
          could have added a vacancy bonus to increase the rent by{" "}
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

const IaiPossibleStep = ({
  previousYear,
  findingYear,
}: Pick<DestabPrehstpaViolFields, "previousYear" | "findingYear">) => (
  <ol className="timeline-element__ordered-list">
    <li>
      <Trans id="timeline.copy.destab_prehstpa_viol.iai_possible">
        Another way the rent increase could have possibly reached the
        destabilization rent limit is if the landlord made <IaiLink /> between{" "}
        {previousYear} and {findingYear}:
      </Trans>
    </li>
  </ol>
);

const OtherExplanationsSection = ({
  findingYear,
  previousYear,
}: Pick<DestabPrehstpaViolFields, "findingYear" | "previousYear">) => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.copy.destab_prehstpa_viol.other_explanations_lead">
        Other possible explanations for the destabilization include:
      </Trans>
    </p>
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.destab_prehstpa_viol.other_tax">
          If the building participated in a <TaxExemptionProgramsLink /> like
          j51 or 421a, and that program expired in {findingYear}. But the laws
          around tax exemptions and rent stabilization are complex, learn more
          here.
        </Trans>
      </li>
      <li>
        <Trans id="timeline.copy.destab_prehstpa_viol.other_rehab">
          If the landlord made a <SubstantialRehabLink /> to the building
          between {previousYear} and {findingYear}. The landlord would have
          needed permission from the tenants on the lease to make a substantial
          rehabilitation and raise the rent.
        </Trans>
      </li>
    </ul>
  </>
);

export const DestabPrehstpaViolEvidence = ({
  hrvdNotedOnRegistration,
  showOtherExplanations,
  longevityAmount,
  ...fields
}: DestabPrehstpaViolEvidenceProps) => {
  const includeLongevity = longevityAmount != null;

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      {hrvdNotedOnRegistration ? (
        <HrvdNotedIntro findingYear={fields.findingYear} />
      ) : (
        <DestabPrehstpaGenericHrvdIntro />
      )}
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
      <IaiPossibleStep {...fields} />
      <IaiExplanationBullets
        unexplainedAmount={fields.unexplainedAmount}
        iaiAmount={fields.unexplainedAmount}
      />
      {showOtherExplanations ? <OtherExplanationsSection {...fields} /> : null}
    </>
  );
};
