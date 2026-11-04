import { Trans } from "@lingui/react/macro";

import { formatTimelineCurrency } from "../../format";

type DestabViolPrehstpaTitleProps = {
  year: number;
};

export const DestabViolPrehstpaTitle = ({
  year,
}: DestabViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_viol_prehstpa">
    The apartment was listed as exempt from rent stabilization in {year}, which
    means it was destabilized. The information we reviewed in your rent history
    does not appear to fully explain how the destabilization was legal.
  </Trans>
);

export const DestabHrvdViolPrehstpaTitle = ({
  year,
}: DestabViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_hrvd_viol_prehstpa">
    The apartment was listed as exempt from rent stabilization in {year}, with
    &ldquo;HIGH RENT VACANCY&rdquo; noted as the reason. The information we
    reviewed in your rent history does not appear to fully explain how the rent
    reached the amount needed for destabilization.
  </Trans>
);

type DestabNoViolPrehstpaTitleProps = {
  findingYear: number;
};

export const DestabNoViolPrehstpaTitle = ({
  findingYear,
}: DestabNoViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_no_viol_prehstpa">
    The apartment was listed as exempt from rent stabilization in {findingYear},
    which means it was destabilized. This appears to be explained by what&apos;s
    in your rent history.
  </Trans>
);

type DestabNoViolPrevOverchargePrehstpaTitleProps = {
  findingYear: number;
};

export const DestabNoViolPrevOverchargePrehstpaTitle = ({
  findingYear,
}: DestabNoViolPrevOverchargePrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_no_viol_prev_overcharge_prehstpa">
    The apartment was listed as exempt from rent stabilization in {findingYear}.
    This appears to be explained by high rent vacancy destabilization, but an
    earlier rent increase may have caused the rent to reach the destabilization
    rent limit sooner.
  </Trans>
);

export const DestabHrvdNoViolPrehstpaTitle = ({
  findingYear,
}: DestabNoViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_hrvd_no_viol_prehstpa">
    The apartment was listed as exempt from rent stabilization in {findingYear},
    with &ldquo;HIGH RENT VACANCY&rdquo; noted as the reason. This appears to be
    explained by what&apos;s in your rent history.
  </Trans>
);

export const DestabNoViolHrvdPrevOverchargePrehstpaTitle = ({
  findingYear,
}: DestabNoViolPrevOverchargePrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_no_viol_hrvd_prev_overcharge_prehstpa">
    The apartment was listed as exempt from rent stabilization in {findingYear},
    with &ldquo;HIGH RENT VACANCY&rdquo; noted as the reason. The rent appears
    to have reached the destabilization rent limit, but an earlier rent increase
    may have caused it to reach that limit sooner.
  </Trans>
);

export const DestabViolPosthstpaTitle = ({
  year,
}: DestabViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_viol_posthstpa">
    The apartment was listed as exempt from rent stabilization in {year}, which
    means it was destabilized. The information in your rent history does not
    appear to fully explain how the destabilization was legal.
  </Trans>
);

type NonregViolPrehstpaNewTenantTitleProps = {
  year: number;
};

export const NonregViolPrehstpaNewTenantTitle = ({
  year,
}: NonregViolPrehstpaNewTenantTitleProps) => (
  <Trans id="timeline.title.nonreg_viol_prehstpa_new_tenant">
    Apartment missing registration from {year} onward. The information we
    checked in your rent history does not seem to explain the missing
    registration.
  </Trans>
);

type NonregViolPrehstpaSameTenantTitleProps = {
  year: number;
};

export const NonregViolPrehstpaSameTenantTitle = ({
  year,
}: NonregViolPrehstpaSameTenantTitleProps) => (
  <Trans id="timeline.title.nonreg_viol_prehstpa_same_tenant">
    Apartment missing registration from {year} onward, and your current rent
    amount may be more than what it should be. The information we checked in
    your rent history does not seem to explain the missing registration or
    current rent amount.
  </Trans>
);

type NonregNoViolSameTenantTitleProps = {
  year: number;
};

export const NonregNoViolSameTenantTitle = ({
  year,
}: NonregNoViolSameTenantTitleProps) => (
  <Trans id="timeline.title.nonreg_no_viol_same_tenant">
    Apartment missing registration from {year} onward, and your current rent
    amount suggests that your apartment is being treated as rent stabilized.
  </Trans>
);

export const IncreaseViolPrehstpaTitle = () => (
  <Trans id="timeline.title.increase_viol_prehstpa">
    Large increase in legal regulated rent that does not appear to be explained
    by allowable bonuses alone.
  </Trans>
);

type IncreaseNoViolPrehstpaTitleProps = {
  previousYear: number;
  findingYear: number;
};

export const IncreaseNoViolPrehstpaTitle = ({
  previousYear,
  findingYear,
}: IncreaseNoViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.increase_no_viol_prehstpa">
    The rent increased by a large amount from {previousYear} to {findingYear}.
    The information in your rent history appears to explain how the increase was
    legal.
  </Trans>
);

type NonregViolPosthstpaNewTenantTitleProps = {
  year: number;
};

export const NonregViolPosthstpaNewTenantTitle = ({
  year,
}: NonregViolPosthstpaNewTenantTitleProps) => (
  <Trans id="timeline.title.nonreg_viol_posthstpa_new_tenant">
    Apartment missing registration from {year} onward. The information we
    checked in your rent history does not seem to explain the missing
    registration.
  </Trans>
);

type NonregViolPosthstpaOverchargeTitleProps = {
  year: number;
};

export const NonregViolPosthstpaOverchargeTitle = ({
  year,
}: NonregViolPosthstpaOverchargeTitleProps) => (
  <Trans id="timeline.title.nonreg_viol_posthstpa_overcharge">
    Apartment is missing registration from {year} onward, and the rent amount
    you reported may be more than what it should be. The information we checked
    in your rent history does not seem to explain the missing registration or
    current rent amount.
  </Trans>
);

type NonregNoViolPosthstpaTitleProps = {
  year: number;
};

export const NonregNoViolPosthstpaTitle = ({
  year,
}: NonregNoViolPosthstpaTitleProps) => (
  <Trans id="timeline.title.nonreg_no_viol_posthstpa">
    Apartment missing registration from year {year} onward. The most recent rent
    amount you reported appears to be in line with standard increases, which
    suggests that your apartment was being treated as rent stabilized during the
    years of missing registration.
  </Trans>
);

type IncreasePosthstpaViolTitleProps = {
  previousYear: number;
  findingYear: number;
};

export const IncreaseLegalViolPosthstpaTitle = ({
  previousYear,
  findingYear,
}: IncreasePosthstpaViolTitleProps) => (
  <Trans id="timeline.title.increase_legal_viol_posthstpa">
    The rent increased by a large amount from {previousYear} to {findingYear}.
    The information in your rent history does not appear to fully explain how
    the increase was legal.
  </Trans>
);

export const IncreasePrefViolPosthstpaTitle = ({
  previousYear,
  findingYear,
}: IncreasePosthstpaViolTitleProps) => (
  <Trans id="timeline.title.increase_pref_viol_posthstpa">
    The preferential rent increased by a large amount from {previousYear} to{" "}
    {findingYear}. The information in your rent history does not appear to fully
    explain how the increase was legal.
  </Trans>
);

export const IncreasePrefNoViolPosthstpaTitle = ({
  previousYear,
  findingYear,
}: IncreasePosthstpaViolTitleProps) => (
  <Trans id="timeline.title.increase_pref_no_viol_posthstpa">
    The preferential rent increased by a large amount from {previousYear} to{" "}
    {findingYear}. The information in your rent history seems to explain how the
    increase was legal.
  </Trans>
);

type RevokePrefViolPosthstpaTitleProps = {
  findingYear: number;
};

export const RevokePrefViolPosthstpaTitle = ({
  findingYear,
}: RevokePrefViolPosthstpaTitleProps) => (
  <Trans id="timeline.title.revoke_pref_viol_posthstpa">
    The preferential rent was removed in {findingYear}. The information we
    reviewed in your rent history does not appear to fully explain how this was
    legal.
  </Trans>
);

export const RevokePrefNoViolPosthstpaTitle = ({
  findingYear,
}: RevokePrefViolPosthstpaTitleProps) => (
  <Trans id="timeline.title.revoke_pref_no_viol_posthstpa">
    The preferential rent was removed in {findingYear}. The information we
    reviewed in your rent history appears to explain how this was legal.
  </Trans>
);

export const Pref421aViolTitle = () => (
  <Trans id="timeline.title.pref_421a_viol">
    Preferential rent charged during the first year of this building&apos;s
    participation in the 421a tax program.
  </Trans>
);

export const MissingRegTitle = () => (
  <Trans id="timeline.title.missing_reg">
    The apartment is missing registration.
  </Trans>
);

export const TempExemptionTitle = () => (
  <Trans id="timeline.title.temp_exemption">
    The apartment was temporarily exempt from stabilization.
  </Trans>
);

export const StillStabTitle = () => (
  <Trans id="timeline.title.still_stab">
    Your apartment appears to be currently registered as rent stabilized.
  </Trans>
);

export const DestabSubRehabPosthstpaTitle = ({
  year,
}: DestabViolPrehstpaTitleProps) => (
  <Trans id="timeline.title.destab_sub_rehab_posthstpa">
    The apartment was listed as exempt from rent stabilization in {year}, which
    means it was destabilized. This appears to be explained by substantial
    rehabilitation.
  </Trans>
);

export const NoFindingTitle = () => (
  <Trans id="timeline.title.no_finding">
    No large rent increases or suspicious deregulations found.
  </Trans>
);

type OutdatedViolTitleProps = {
  yearLastRegistered: number;
  rentAnswerYear: number;
  currentRent: number;
};

export const OutdatedViolTitle = ({
  yearLastRegistered,
  rentAnswerYear,
  currentRent,
}: OutdatedViolTitleProps) => {
  const formattedRent = formatTimelineCurrency(currentRent);

  return (
    <Trans id="timeline.title.outdated_viol">
      The rent increased by a large amount between {yearLastRegistered} and{" "}
      {rentAnswerYear}, when you let us know the rent was {formattedRent} a
      month. The information in your rent history does not appear to fully
      explain how the increase was legal.
    </Trans>
  );
};

type MismatchViolTitleProps = {
  rentAnswerYear: number;
  currentRent: number;
};

export const MismatchViolTitle = ({
  rentAnswerYear,
  currentRent,
}: MismatchViolTitleProps) => {
  const formattedRent = formatTimelineCurrency(currentRent);

  return (
    <Trans id="timeline.title.mismatch_viol">
      The rent amount listed in your rent history in {rentAnswerYear} appears to
      be less than {formattedRent}, the total monthly rent for {rentAnswerYear},
      based on what you let us know.
    </Trans>
  );
};

type NonregMiddleOverchargeTitleProps = {
  gapStartYear: number;
  gapEndYear: number;
  previousYear: number;
  postGapYear: number;
};

export const NonregMiddleOverchargeTitle = ({
  gapStartYear,
  gapEndYear,
  previousYear,
  postGapYear,
}: NonregMiddleOverchargeTitleProps) => (
  <Trans id="timeline.title.nonreg_middle_overcharge">
    The apartment is missing registration from {gapStartYear} to {gapEndYear}.
    The rent increased by a large amount from {previousYear} to {postGapYear}.
    The information in your rent history does not appear to fully explain how
    the increase was legal.
  </Trans>
);

type NonregMiddlePrehstpaTitleProps = {
  gapStartYear: number;
  gapEndYear: number;
};

export const NonregMiddlePrehstpaTitle = ({
  gapStartYear,
  gapEndYear,
}: NonregMiddlePrehstpaTitleProps) => (
  <Trans id="timeline.title.nonreg_middle_prehstpa">
    The apartment is missing registration from {gapStartYear} to {gapEndYear}.
  </Trans>
);

type NonregEndPrehstpaTitleProps = {
  gapStartYear: number;
};

export const NonregEndPrehstpaTitle = ({
  gapStartYear,
}: NonregEndPrehstpaTitleProps) => (
  <Trans id="timeline.title.nonreg_end_prehstpa">
    The apartment is missing registration from {gapStartYear} onward.
  </Trans>
);

type NonregEndOverchargeTitleProps = {
  gapStartYear: number;
  previousYear: number;
  rentAnswerYear: number;
  currentRent: number;
};

export const NonregEndOverchargeTitle = ({
  gapStartYear,
  previousYear,
  rentAnswerYear,
  currentRent,
}: NonregEndOverchargeTitleProps) => {
  const formattedRent = formatTimelineCurrency(currentRent);

  return (
    <Trans id="timeline.title.nonreg_end_overcharge">
      The apartment is missing registration from {gapStartYear} onward. During
      those years, the rent increased by a large amount between {previousYear}{" "}
      and {rentAnswerYear}, when you let us know the rent was {formattedRent} a
      month. The information in your rent history does not appear to fully
      explain how the increase was legal.
    </Trans>
  );
};
