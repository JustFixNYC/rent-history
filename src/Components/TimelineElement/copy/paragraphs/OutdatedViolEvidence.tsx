import { Trans } from "@lingui/react/macro";

import {
  IaiLink,
  LongevityBonusLink,
  PreferentialRentLink,
  StandardAllowableRentIncreaseLink,
  SubstantialRehabLink,
  SuccessionLink,
  TaxExemptionProgramsLink,
  VacancyBonusLink,
  HrvdLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import {
  PosthstpaViolationEvidenceIntro,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

export type OutdatedViolEvidenceVariant = {
  era: "prehstpa" | "posthstpa";
  tenant: "same_tenant" | "new_tenant";
  rentKind: "legal" | "preferential";
};

type OutdatedViolEvidenceProps = OutdatedViolEvidenceVariant & {
  yearLastRegistered: number;
  rentAnswerYear: number;
  previousRent: number;
  currentRent: number;
  maxRent: number;
  unexplainedAmount: number;
  leaseTerm: string;
};

const OutdatedRhEndsStep = ({
  yearLastRegistered,
}: {
  yearLastRegistered: number;
}) => (
  <li>
    <Trans id="timeline.copy.outdated.rh_ends_at_year">
      Your rent history only includes data up to {yearLastRegistered}.
    </Trans>
  </li>
);

const OutdatedRentIncreaseStep = ({
  yearLastRegistered,
  rentAnswerYear,
  previousRent,
  currentRent,
  rentKind,
}: Pick<
  OutdatedViolEvidenceProps,
  | "yearLastRegistered"
  | "rentAnswerYear"
  | "previousRent"
  | "currentRent"
  | "rentKind"
>) => {
  const formattedPrevious = formatTimelineCurrency(previousRent);
  const formattedCurrent = formatTimelineCurrency(currentRent);

  if (rentKind === "preferential") {
    return (
      <li>
        <Trans id="timeline.copy.outdated.rent_increase_step.pref">
          The <PreferentialRentLink /> listed in your rent history increased
          from {formattedPrevious} in {yearLastRegistered} to {formattedCurrent}{" "}
          in {rentAnswerYear}, based on what you let us know.
        </Trans>
      </li>
    );
  }

  return (
    <li>
      <Trans id="timeline.copy.outdated.rent_increase_step.legal">
        The rent listed in your rent history increased from {formattedPrevious}{" "}
        in {yearLastRegistered} to {formattedCurrent} in {rentAnswerYear}, based
        on what you let us know.
      </Trans>
    </li>
  );
};

const OutdatedStandardAllowableStep = ({
  yearLastRegistered,
  rentAnswerYear,
  leaseTerm,
  maxRent,
}: Pick<
  OutdatedViolEvidenceProps,
  "yearLastRegistered" | "rentAnswerYear" | "leaseTerm" | "maxRent"
>) => {
  const formattedMax = formatTimelineCurrency(maxRent);

  return (
    <li>
      <Trans id="timeline.copy.outdated.standard_allowable_between_years">
        According to the <StandardAllowableRentIncreaseLink /> for {leaseTerm}{" "}
        leases between {yearLastRegistered} and {rentAnswerYear} the landlord
        could have raised the rent up to {formattedMax}.
      </Trans>
    </li>
  );
};

const OutdatedVacancyLongevityPossibleStep = () => (
  <li>
    <Trans id="timeline.copy.outdated.vacancy_longevity_possible">
      One possible explanation could be if the landlord used a{" "}
      <VacancyBonusLink /> and a <LongevityBonusLink /> to increase the rent.
    </Trans>
  </li>
);

const OutdatedVacancyLongevityDisqualifier = ({
  yearLastRegistered,
}: {
  yearLastRegistered: number;
}) => (
  <ul className="timeline-element__bullet-list">
    <li>
      <Trans id="timeline.copy.outdated.vacancy_longevity_disqualifier">
        But the landlord likely could not have used a vacancy or a longevity
        bonus because you let us know that you&apos;ve either been on the lease
        since {yearLastRegistered}, or that you inherited the lease through{" "}
        <SuccessionLink /> from someone who was on the lease in{" "}
        {yearLastRegistered}.
      </Trans>
    </li>
  </ul>
);

const OutdatedOtherExplanationsLead = () => (
  <li>
    <Trans id="timeline.copy.outdated.other_explanations_lead">
      Other possible explanations for the large rent increase include:
    </Trans>
  </li>
);

const OutdatedPosthstpaExplanationsLead = () => (
  <li>
    <Trans id="timeline.copy.outdated.posthstpa_explanations_lead">
      Possible explanations for the large rent increase include:
    </Trans>
  </li>
);

const OutdatedIaiExplanationBullet = ({
  yearLastRegistered,
  iaiPermissionAudience,
}: {
  yearLastRegistered: number;
  iaiPermissionAudience: "same_tenant" | "new_tenant";
}) => (
  <li>
    {iaiPermissionAudience === "new_tenant" ? (
      <Trans id="timeline.copy.outdated.explanation.iai.new_tenant">
        If the landlord made <IaiLink /> after {yearLastRegistered}. The
        landlord would have needed permission from the tenants on the lease to
        make improvements and raise the rent.
      </Trans>
    ) : (
      <Trans id="timeline.copy.outdated.explanation.iai.same_tenant">
        If the landlord made <IaiLink /> after {yearLastRegistered}. The
        landlord would have needed permission from you or other tenants on the
        lease to make improvements and raise the rent.
      </Trans>
    )}
  </li>
);

const OutdatedTaxExplanationBullet = ({
  yearLastRegistered,
}: {
  yearLastRegistered: number;
}) => (
  <li>
    <Trans id="timeline.copy.outdated.explanation.tax">
      If the building participated in a <TaxExemptionProgramsLink /> like j51 or
      421a, and that program expired after {yearLastRegistered}. But the laws
      around tax exemptions and rent stabilization are complex, learn more here
      .
    </Trans>
  </li>
);

const OutdatedRehabExplanationBullet = ({
  yearLastRegistered,
}: {
  yearLastRegistered: number;
}) => (
  <li>
    <Trans id="timeline.copy.outdated.explanation.rehab">
      If the landlord made a <SubstantialRehabLink /> to the building after{" "}
      {yearLastRegistered}. The landlord would have needed permission from you
      or other tenants on the lease to make a substantial rehabilitation and
      raise the rent.
    </Trans>
  </li>
);

const OutdatedHrvdExplanationBullet = () => (
  <li>
    <Trans id="timeline.copy.outdated.explanation.hrvd">
      If the rent reached the <HrvdLink /> amount during the years of missing
      registration, the landlord could have destabilized the apartment and
      increased the rent by large amounts.
    </Trans>
  </li>
);

const OutdatedExplanationBullets = ({
  yearLastRegistered,
  era,
  tenant,
}: Pick<
  OutdatedViolEvidenceProps,
  "yearLastRegistered" | "era" | "tenant"
>) => {
  const iaiAudience = tenant === "new_tenant" ? "new_tenant" : "same_tenant";

  return (
    <ul className="timeline-element__bullet-list">
      {era === "prehstpa" && tenant === "new_tenant" ? (
        <OutdatedHrvdExplanationBullet />
      ) : null}
      <OutdatedIaiExplanationBullet
        yearLastRegistered={yearLastRegistered}
        iaiPermissionAudience={iaiAudience}
      />
      <OutdatedTaxExplanationBullet yearLastRegistered={yearLastRegistered} />
      <OutdatedRehabExplanationBullet yearLastRegistered={yearLastRegistered} />
    </ul>
  );
};

export const OutdatedViolEvidence = (props: OutdatedViolEvidenceProps) => {
  const { era, tenant, unexplainedAmount } = props;

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <OutdatedRhEndsStep yearLastRegistered={props.yearLastRegistered} />
        <OutdatedRentIncreaseStep {...props} />
        <OutdatedStandardAllowableStep {...props} />
        <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
        {era === "prehstpa" ? <OutdatedVacancyLongevityPossibleStep /> : null}
        {era === "posthstpa" ? <OutdatedPosthstpaExplanationsLead /> : null}
      </ol>
      {era === "prehstpa" && tenant === "same_tenant" ? (
        <OutdatedVacancyLongevityDisqualifier
          yearLastRegistered={props.yearLastRegistered}
        />
      ) : null}
      {era === "prehstpa" ? (
        <ol className="timeline-element__ordered-list">
          <OutdatedOtherExplanationsLead />
        </ol>
      ) : null}
      <OutdatedExplanationBullets
        yearLastRegistered={props.yearLastRegistered}
        era={era}
        tenant={tenant}
      />
    </>
  );
};
