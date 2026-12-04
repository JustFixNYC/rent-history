import { Trans } from "@lingui/react/macro";

import {
  IaiLink,
  LegalRegulatedRentLink,
  PreferentialRentLink,
  StandardAllowableRentIncreaseLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";

export const PosthstpaViolationEvidenceIntro = () => (
  <p className="timeline-element__copy-paragraph timeline-element__copy-paragraph--intro">
    <Trans id="timeline.copy.posthstpa_violation_evidence_intro">
      This section walks through the potential violation step-by-step.
    </Trans>
  </p>
);

type RentIncreaseFromPriorYearStepProps = {
  previousYear: number;
  findingYear: number;
  previousRent: number;
  currentRent: number;
  rentKind: "legal" | "preferential";
};

export const RentIncreaseFromPriorYearStep = ({
  previousYear,
  findingYear,
  previousRent,
  currentRent,
  rentKind,
}: RentIncreaseFromPriorYearStepProps) => {
  const formattedPrevious = formatTimelineCurrency(previousRent);
  const formattedCurrent = formatTimelineCurrency(currentRent);

  if (rentKind === "preferential") {
    return (
      <li>
        <Trans id="timeline.copy.posthstpa_increase.rent_from_prior_year.pref">
          The <PreferentialRentLink /> listed in your rent history increased
          from {formattedPrevious} in {previousYear} to {formattedCurrent} in{" "}
          {findingYear}.
        </Trans>
      </li>
    );
  }

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.rent_from_prior_year.legal">
        The rent listed in your rent history increased from {formattedPrevious}{" "}
        in {previousYear} to {formattedCurrent} in {findingYear}.
      </Trans>
    </li>
  );
};

type StandardAllowableIncreaseStepProps = {
  findingYear: number;
  leaseTerm: string;
  maxRent: number;
  rentKind: "legal" | "preferential";
};

export const StandardAllowableIncreaseStep = ({
  findingYear,
  leaseTerm,
  maxRent,
  rentKind,
}: StandardAllowableIncreaseStepProps) => {
  const formattedMax = formatTimelineCurrency(maxRent);

  if (rentKind === "preferential") {
    return (
      <li>
        <Trans id="timeline.copy.posthstpa_increase.standard_allowable.pref">
          According to the <StandardAllowableRentIncreaseLink /> for {leaseTerm}{" "}
          leases in {findingYear}, the landlord could have raised the
          preferential rent up to {formattedMax}.
        </Trans>
      </li>
    );
  }

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.standard_allowable.legal">
        According to the <StandardAllowableRentIncreaseLink /> for {leaseTerm}{" "}
        leases in {findingYear}, the landlord could have raised the rent up to{" "}
        {formattedMax}.
      </Trans>
    </li>
  );
};

type UnexplainedAmountStepProps = {
  unexplainedAmount: number;
};

export const UnexplainedAmountStep = ({
  unexplainedAmount,
}: UnexplainedAmountStepProps) => {
  const formatted = formatTimelineCurrency(unexplainedAmount);

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.unexplained_amount">
        That leaves {formatted} of the rent increase unexplained.
      </Trans>
    </li>
  );
};

type PrefTenancyChangeStepProps = {
  previousYear: number;
  findingYear: number;
  maxRent: number;
  tenancyChanged?: boolean;
};

export const PrefTenancyChangeStep = ({
  previousYear,
  findingYear,
  maxRent,
  tenancyChanged = false,
}: PrefTenancyChangeStepProps) => {
  const formattedMax = formatTimelineCurrency(maxRent);

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.tenancy_change_possible">
        One possible explanation could be if there was a change in tenancy from{" "}
        {previousYear} to {findingYear}, which would have allowed the landlord
        to either remove the preferential rent or increase the preferential rent
        to {formattedMax}.
      </Trans>
      <ul className="timeline-element__bullet-list">
        <li>
          {tenancyChanged ? (
            <Trans id="timeline.copy.posthstpa_increase.tenancy_change_confirmed_pref_limit">
              Because there was a change in tenancy from {previousYear} to{" "}
              {findingYear}, the landlord could have raised the preferential up
              to {formattedMax}.
            </Trans>
          ) : (
            <Trans id="timeline.copy.posthstpa_increase.no_tenancy_change_pref_limit">
              Because there was no change in tenancy from {previousYear} to{" "}
              {findingYear}, the landlord could not have raised the preferential
              rent beyond {formattedMax}, using the standard allowable increase
              alone.
            </Trans>
          )}
        </li>
      </ul>
    </li>
  );
};

type IaiExplanationLeadProps = {
  variant: "legal" | "pref";
  iaiNotedOnDocument: boolean;
  findingYear: number;
  previousYear: number;
};

export const IaiExplanationLead = ({
  variant,
  iaiNotedOnDocument,
  findingYear,
  previousYear,
}: IaiExplanationLeadProps) => {
  if (iaiNotedOnDocument) {
    if (variant === "pref") {
      return (
        <li>
          <Trans id="timeline.copy.posthstpa_increase.iai_lead.noted.pref">
            Another possible explanation for the large rent increase is if an{" "}
            <IaiLink /> (or &quot;IAI&quot;) appears on your rent history in{" "}
            {findingYear}:
          </Trans>
        </li>
      );
    }

    return (
      <li>
        <Trans id="timeline.copy.posthstpa_increase.iai_lead.noted.legal">
          One possible explanation for the large rent increase is if an{" "}
          <IaiLink /> (or &quot;IAI&quot;) appears on your rent history in{" "}
          {findingYear}:
        </Trans>
      </li>
    );
  }

  if (variant === "pref") {
    return (
      <li>
        <Trans id="timeline.copy.posthstpa_increase.iai_lead.default.pref">
          Another possible explanation for the large rent increase could be if
          the landlord made <IaiLink /> between {previousYear} and {findingYear}
          .
        </Trans>
      </li>
    );
  }

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.iai_lead.default.legal">
        One possible explanation for the large rent increase could be if the
        landlord made <IaiLink /> between {previousYear} and {findingYear}.
      </Trans>
    </li>
  );
};

type IaiExplanationBulletsProps = {
  unexplainedAmount: number;
  iaiAmount: number;
};

export const IaiExplanationBullets = ({
  unexplainedAmount,
  iaiAmount,
}: IaiExplanationBulletsProps) => {
  const formattedUnexplained = formatTimelineCurrency(unexplainedAmount);
  const formattedIai = formatTimelineCurrency(iaiAmount);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.posthstpa_increase.iai_cost_records">
          To explain the remaining {formattedUnexplained}, the landlord would
          have needed to spend about {formattedIai} on improvements and have
          records proving the work was done.
        </Trans>
      </li>
      <li>
        <Trans id="timeline.copy.posthstpa_increase.iai_permission">
          The landlord would have also needed permission from the tenants on the
          lease to make improvements and raise the rent.
        </Trans>
      </li>
    </ul>
  );
};

type RevokePrefRentTransitionStepProps = {
  previousYear: number;
  findingYear: number;
  prefRent: number;
  legalRent: number;
};

export const RevokePrefRentTransitionStep = ({
  previousYear,
  findingYear,
  prefRent,
  legalRent,
}: RevokePrefRentTransitionStepProps) => {
  const formattedPref = formatTimelineCurrency(prefRent);
  const formattedLegal = formatTimelineCurrency(legalRent);

  return (
    <li>
      <Trans id="timeline.copy.revoke_pref_posthstpa.rent_transition">
        The rent listed in your rent history increased from a{" "}
        <PreferentialRentLink /> of {formattedPref} in {previousYear} to a{" "}
        <LegalRegulatedRentLink /> of {formattedLegal} in {findingYear}.
      </Trans>
    </li>
  );
};

type RevokePrefTenancyChangeStepProps = {
  previousYear: number;
  findingYear: number;
  maxRent: number;
  tenancyChanged?: boolean;
};

export const RevokePrefTenancyChangeStep = ({
  previousYear,
  findingYear,
  maxRent,
  tenancyChanged = false,
}: RevokePrefTenancyChangeStepProps) => (
  <li>
    <Trans id="timeline.copy.revoke_pref_posthstpa.tenancy_change_possible">
      One possible explanation could be if there was a change in tenancy from{" "}
      {previousYear} to {findingYear}, which would have allowed the landlord to
      either remove the preferential rent or increase the preferential rent to{" "}
      {formatTimelineCurrency(maxRent)}.
    </Trans>
    <ul className="timeline-element__bullet-list">
      <li>
        {tenancyChanged ? (
          <Trans id="timeline.copy.revoke_pref_posthstpa.tenancy_change_confirmed">
            Because there was a change in tenancy from {previousYear} to{" "}
            {findingYear}, the landlord could have removed the preferential rent
            and offered a legal regulated rent.
          </Trans>
        ) : (
          <Trans id="timeline.copy.revoke_pref_posthstpa.no_tenancy_change">
            Because there was no change in tenancy from {previousYear} to{" "}
            {findingYear}, the landlord could not have removed the preferential
            rent.
          </Trans>
        )}
      </li>
    </ul>
  </li>
);

type NoPrefRentListedStepProps = {
  findingYear: number;
};

export const NoPrefRentListedStep = ({
  findingYear,
}: NoPrefRentListedStepProps) => (
  <li>
    <Trans id="timeline.copy.revoke_pref_posthstpa.no_pref_listed">
      There is no preferential rent listed in your rent history in {findingYear}
      .
    </Trans>
  </li>
);

type PrefRentWithinAllowedStepProps = {
  findingYear: number;
  prefRent: number;
};

export const PrefRentWithinAllowedStep = ({
  findingYear,
  prefRent,
}: PrefRentWithinAllowedStepProps) => {
  const formattedRent = formatTimelineCurrency(prefRent);

  return (
    <li>
      <Trans id="timeline.copy.posthstpa_increase.pref_rent_within_allowed">
        The preferential rent listed in your rent history in {findingYear} is{" "}
        {formattedRent}, which is equal to, or less than, the amount the
        landlord could have raised the preferential rent to.
      </Trans>
    </li>
  );
};
