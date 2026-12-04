import { Trans } from "@lingui/react/macro";

import {
  IaiLink,
  LongevityBonusLink,
  StandardAllowableRentIncreaseLink,
  VacancyBonusLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { NonregMiddleOverchargeFields } from "../nonregOverchargeFields";
import {
  PosthstpaViolationEvidenceIntro,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

type NonregMiddleOverchargeEvidenceProps = NonregMiddleOverchargeFields & {
  era: "prehstpa" | "posthstpa";
};

const MissingRegBetweenYearsStep = ({
  gapStartYear,
  gapEndYear,
}: Pick<NonregMiddleOverchargeFields, "gapStartYear" | "gapEndYear">) => (
  <li>
    <Trans id="timeline.copy.nonreg_middle.missing_reg_between_years">
      The apartment is missing registration from {gapStartYear} to {gapEndYear}.
    </Trans>
  </li>
);

export const MiddleRentIncreaseStep = ({
  previousYear,
  postGapYear,
  previousRent,
  postGapRent,
}: Pick<
  NonregMiddleOverchargeFields,
  "previousYear" | "postGapYear" | "previousRent" | "postGapRent"
>) => {
  const formattedPrevious = formatTimelineCurrency(previousRent);
  const formattedPostGap = formatTimelineCurrency(postGapRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_middle.rent_increase_step">
        The rent listed in your rent history increased from {formattedPrevious}{" "}
        in {previousYear} to {formattedPostGap} in {postGapYear}.
      </Trans>
    </li>
  );
};

export const MiddleStandardAllowableStep = ({
  previousYear,
  postGapYear,
  leaseTerm,
  maxRent,
}: Pick<
  NonregMiddleOverchargeFields,
  "previousYear" | "postGapYear" | "leaseTerm" | "maxRent"
>) => {
  const formattedMax = formatTimelineCurrency(maxRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_middle.standard_allowable_between_years">
        According to the <StandardAllowableRentIncreaseLink /> for {leaseTerm}{" "}
        leases between {previousYear} and {postGapYear} the landlord could have
        raised the rent up to {formattedMax}.
      </Trans>
    </li>
  );
};

const MiddleVacancyLongevityPossibleStep = () => (
  <li>
    <Trans id="timeline.copy.nonreg_middle.vacancy_longevity_possible">
      One possible explanation could be if the landlord used a{" "}
      <VacancyBonusLink /> and a <LongevityBonusLink /> once, or multiple times
      to increase the rent during the years of missing registration.
    </Trans>
  </li>
);

const MiddleVacancyConfirmedBullet = ({
  previousYear,
  postGapYear,
  tenancyChangeYear,
  rgbIncreasePercentage,
  rentAfterVacancy,
}: Pick<
  NonregMiddleOverchargeFields,
  | "previousYear"
  | "postGapYear"
  | "tenancyChangeYear"
  | "rgbIncreasePercentage"
  | "rentAfterVacancy"
>) => {
  const formattedRent = formatTimelineCurrency(rentAfterVacancy!);

  return (
    <ul className="timeline-element__bullet-list">
      <li>
        <Trans id="timeline.copy.nonreg_middle.vacancy_confirmed_example">
          Because there was at least one change in tenancy at some point between{" "}
          {previousYear} and {postGapYear}, the landlord could have added a
          vacancy bonus to increase the rent. For example, if the change in
          tenancy happened in {tenancyChangeYear}, then the landlord could have
          raised the rent by {rgbIncreasePercentage}%, bringing the rent to{" "}
          {formattedRent}.
        </Trans>
      </li>
    </ul>
  );
};

const MiddleVacancyNotConfirmedBullet = ({
  previousYear,
  postGapYear,
}: Pick<NonregMiddleOverchargeFields, "previousYear" | "postGapYear">) => (
  <ul className="timeline-element__bullet-list">
    <li>
      <Trans id="timeline.copy.nonreg_middle.vacancy_not_confirmed">
        Because there was no change in tenancy between {previousYear} and{" "}
        {postGapYear}, the landlord could not have added a vacancy bonus or
        longevity bonus.
      </Trans>
    </li>
  </ul>
);

const MiddlePrehstpaIaiStep = () => (
  <ol className="timeline-element__ordered-list">
    <li>
      <Trans id="timeline.copy.nonreg_middle.iai_during_missing_reg">
        Another possible explanation for the large rent increase could be if the
        landlord made <IaiLink /> during the years of missing registration. The
        landlord would have needed permission from tenants on the lease to make
        improvements and raise the rent.
      </Trans>
    </li>
  </ol>
);

const MiddlePosthstpaIaiStep = () => (
  <li>
    <Trans id="timeline.copy.nonreg_middle.posthstpa_iai_during_missing_reg">
      One possible explanation for the large rent increase could be if the
      landlord made <IaiLink /> during the years of missing registration. The
      landlord would have needed permission from tenants on the lease to make
      improvements and raise the rent.
    </Trans>
  </li>
);

export const NonregMiddleOverchargeEvidence = (
  props: NonregMiddleOverchargeEvidenceProps
) => {
  const { era, unexplainedAmount, vacancyBonusConfirmed } = props;

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <MissingRegBetweenYearsStep
          gapStartYear={props.gapStartYear}
          gapEndYear={props.gapEndYear}
        />
        <MiddleRentIncreaseStep {...props} />
        <MiddleStandardAllowableStep {...props} />
        <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
        {era === "prehstpa" ? <MiddleVacancyLongevityPossibleStep /> : null}
        {era === "posthstpa" ? <MiddlePosthstpaIaiStep /> : null}
      </ol>
      {era === "prehstpa" && vacancyBonusConfirmed ? (
        <MiddleVacancyConfirmedBullet {...props} />
      ) : null}
      {era === "prehstpa" && !vacancyBonusConfirmed ? (
        <MiddleVacancyNotConfirmedBullet {...props} />
      ) : null}
      {era === "prehstpa" ? <MiddlePrehstpaIaiStep /> : null}
    </>
  );
};
