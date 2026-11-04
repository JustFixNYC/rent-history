import { Trans } from "@lingui/react/macro";

import {
  IaiLink,
  HrvdLink,
  LongevityBonusLink,
  StandardAllowableRentIncreaseLink,
  SubstantialRehabLink,
  SuccessionLink,
  TaxExemptionProgramsLink,
  VacancyBonusLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { NonregEndOverchargeFields } from "../nonregOverchargeFields";
import {
  PosthstpaViolationEvidenceIntro,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

export type NonregEndOverchargeTenant = "same_tenant" | "new_tenant";

type NonregEndOverchargeEvidenceProps = NonregEndOverchargeFields & {
  tenant: NonregEndOverchargeTenant;
};

export const NonregEndMissingRegOnwardStep = ({
  gapStartYear,
}: {
  gapStartYear: number;
}) => (
  <li>
    <Trans id="timeline.copy.nonreg_end.missing_reg_onward">
      The apartment is missing registration from {gapStartYear} onward.
    </Trans>
  </li>
);

export const NonregEndRentIncreaseStep = ({
  previousYear,
  rentAnswerYear,
  previousRent,
  currentRent,
}: Pick<
  NonregEndOverchargeFields,
  "previousYear" | "rentAnswerYear" | "previousRent" | "currentRent"
>) => {
  const formattedPrevious = formatTimelineCurrency(previousRent);
  const formattedCurrent = formatTimelineCurrency(currentRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_end.rent_increase_step">
        The rent listed in your rent history increased from {formattedPrevious}{" "}
        in {previousYear} to {formattedCurrent} in {rentAnswerYear}, based on
        what you let us know.
      </Trans>
    </li>
  );
};

export const NonregEndStandardAllowableStep = ({
  previousYear,
  rentAnswerYear,
  leaseTerm,
  maxRent,
}: Pick<
  NonregEndOverchargeFields,
  "previousYear" | "rentAnswerYear" | "leaseTerm" | "maxRent"
>) => {
  const formattedMax = formatTimelineCurrency(maxRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_end.standard_allowable_between_years">
        According to the <StandardAllowableRentIncreaseLink /> for {leaseTerm}{" "}
        leases between {previousYear} and {rentAnswerYear} the landlord could
        have raised the rent up to {formattedMax}.
      </Trans>
    </li>
  );
};

const EndVacancyLongevitySameTenantStep = () => (
  <li>
    <Trans id="timeline.copy.nonreg_end.vacancy_longevity_same_tenant">
      One possible explanation could be if the landlord used a{" "}
      <VacancyBonusLink /> and a <LongevityBonusLink /> to increase the rent:
    </Trans>
  </li>
);

const EndVacancyLongevityNewTenantStep = () => (
  <li>
    <Trans id="timeline.copy.nonreg_end.vacancy_longevity_new_tenant">
      One possible explanation could be if the landlord used a{" "}
      <VacancyBonusLink /> and a <LongevityBonusLink /> to increase the rent.
    </Trans>
  </li>
);

const EndVacancyDisqualifier = ({ previousYear }: { previousYear: number }) => (
  <ul className="timeline-element__bullet-list">
    <li>
      <Trans id="timeline.copy.nonreg_end.vacancy_disqualifier">
        The landlord likely could not have used a vacancy or a longevity bonus
        because you let us know that you&apos;ve either been on the lease since{" "}
        {previousYear}, or that you inherited the lease through{" "}
        <SuccessionLink /> from someone who was on the lease in {previousYear}.
      </Trans>
    </li>
  </ul>
);

const EndOtherExplanationsLead = () => (
  <li>
    <Trans id="timeline.copy.nonreg_end.other_explanations_lead">
      Other possible explanations for the large rent increase include:
    </Trans>
  </li>
);

const EndHrvdExplanationBullet = () => (
  <li>
    <Trans id="timeline.copy.nonreg_end.explanation.hrvd">
      If the rent reached the <HrvdLink /> amount during the years of missing
      registration, the landlord could have destabilized the apartment and
      increased the rent by large amounts.
    </Trans>
  </li>
);

export const EndIaiExplanationBullet = ({
  tenant,
}: {
  tenant: NonregEndOverchargeTenant;
}) => (
  <li>
    {tenant === "new_tenant" ? (
      <Trans id="timeline.copy.nonreg_end.explanation.iai.new_tenant">
        If the landlord made <IaiLink /> during the years of missing
        registration. The landlord would have needed permission from the tenants
        on the lease to make improvements and raise the rent.
      </Trans>
    ) : (
      <Trans id="timeline.copy.nonreg_end.explanation.iai.same_tenant">
        If the landlord made <IaiLink /> during the years of missing
        registration. The landlord would have needed permission from you or
        other tenants on the lease to make improvements and raise the rent.
      </Trans>
    )}
  </li>
);

export const EndTaxExplanationBullet = () => (
  <li>
    <Trans id="timeline.copy.nonreg_end.explanation.tax">
      If the building participated in a <TaxExemptionProgramsLink /> like j51 or
      421a, and that program expired during the years of missing registration.
      But the laws around tax exemptions and rent stabilization are complex,{" "}
      learn more here.
    </Trans>
  </li>
);

export const EndRehabExplanationBullet = ({
  tenant,
}: {
  tenant: NonregEndOverchargeTenant;
}) => (
  <li>
    {tenant === "new_tenant" ? (
      <Trans id="timeline.copy.nonreg_end.explanation.rehab.new_tenant">
        If the landlord made a <SubstantialRehabLink /> to the building during
        the years of missing registration. The landlord would have needed
        permission from you or other tenants on the lease to make a substantial
        rehabilitation and raise the rent.
      </Trans>
    ) : (
      <Trans id="timeline.copy.nonreg_end.explanation.rehab.same_tenant">
        If the landlord made a <SubstantialRehabLink /> to the building during
        the years of missing registration. The landlord would have needed
        permission from you or other tenants on the lease to make a substantial
        rehabilitation and raise the rent.
      </Trans>
    )}
  </li>
);

export const NonregEndOverchargeEvidence = (
  props: NonregEndOverchargeEvidenceProps
) => {
  const { tenant, unexplainedAmount } = props;

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <NonregEndMissingRegOnwardStep gapStartYear={props.gapStartYear} />
        <NonregEndRentIncreaseStep {...props} />
        <NonregEndStandardAllowableStep {...props} />
        <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
        {tenant === "same_tenant" ? (
          <EndVacancyLongevitySameTenantStep />
        ) : (
          <EndVacancyLongevityNewTenantStep />
        )}
        {tenant === "new_tenant" ? <EndOtherExplanationsLead /> : null}
      </ol>
      {tenant === "same_tenant" ? (
        <EndVacancyDisqualifier previousYear={props.previousYear} />
      ) : null}
      {tenant === "same_tenant" ? (
        <ol className="timeline-element__ordered-list">
          <EndOtherExplanationsLead />
        </ol>
      ) : null}
      <ul className="timeline-element__bullet-list">
        <EndHrvdExplanationBullet />
        <EndIaiExplanationBullet tenant={tenant} />
        <EndTaxExplanationBullet />
        <EndRehabExplanationBullet tenant={tenant} />
      </ul>
    </>
  );
};
