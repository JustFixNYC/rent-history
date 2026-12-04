import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";

import { GlossaryLink } from "./GlossaryLink";

/** Shared glossary term links (modal bodies stubbed for now). */
export const VacancyBonusLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`vacancy bonus`)}
      modalTitle={_(msg`Vacancy bonus`)}
    />
  );
};

export const LongevityBonusLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`longevity bonus`)}
      modalTitle={_(msg`Longevity bonus`)}
    />
  );
};

export const HrvdLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`high rent vacancy destabilization`)}
      modalTitle={_(msg`High rent vacancy destabilization`)}
    />
  );
};

export const IaiLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`Individual Apartment Improvements (IAIs)`)}
      modalTitle={_(msg`Individual Apartment Improvements (IAIs)`)}
    />
  );
};

export const SubstantialRehabLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`substantial rehabilitation`)}
      modalTitle={_(msg`Substantial rehabilitation`)}
    />
  );
};

export const TaxExemptionProgramsLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`tax exemption programs`)}
      modalTitle={_(msg`Tax exemption programs`)}
    />
  );
};

export const OverchargeDamagesLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`overcharge damages`)}
      modalTitle={_(msg`Overcharge damages`)}
    />
  );
};

export const BaseRentLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink term={_(msg`base rent`)} modalTitle={_(msg`Base rent`)} />
  );
};

export const StandardRgbIncreasesLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`standard RGB increases`)}
      modalTitle={_(msg`Standard RGB increases`)}
    />
  );
};

export const StandardAllowableRentIncreaseLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`standard allowable rent increase`)}
      modalTitle={_(msg`Standard allowable rent increase`)}
    />
  );
};

export const PreferentialRentLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`preferential rent`)}
      modalTitle={_(msg`Preferential rent`)}
    />
  );
};

export const LegalRegulatedRentLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`legal regulated rent`)}
      modalTitle={_(msg`Legal regulated rent`)}
    />
  );
};

export const SuccessionLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink term={_(msg`succession`)} modalTitle={_(msg`Succession`)} />
  );
};

export const DhcrLink = () => {
  const { _ } = useLingui();
  return <GlossaryLink term={_(msg`DHCR`)} modalTitle={_(msg`DHCR`)} />;
};

export const MissingRegistrationLink = () => {
  const { _ } = useLingui();
  return (
    <GlossaryLink
      term={_(msg`missing registration`)}
      modalTitle={_(msg`Missing registration`)}
    />
  );
};
