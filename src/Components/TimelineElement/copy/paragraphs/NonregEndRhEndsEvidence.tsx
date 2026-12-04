import { Trans } from "@lingui/react/macro";

import {
  MissingRegistrationLink,
  SubstantialRehabLink,
  TaxExemptionProgramsLink,
} from "../../../GlossaryLink/glossaryTerms";

type NonregEndRhEndsEvidenceProps = {
  gapStartYear: number;
  dataEndYear: number;
};

export const NonregEndRhEndsEvidence = ({
  gapStartYear,
  dataEndYear,
}: NonregEndRhEndsEvidenceProps) => (
  <ol className="timeline-element__ordered-list">
    <li>
      <Trans id="timeline.copy.nonreg_end_rh_ends.apartment_data_up_to">
        Your apartment only includes data up to {dataEndYear}.
      </Trans>
    </li>
    <li>
      <Trans id="timeline.copy.nonreg_end_rh_ends.missing_reg_onward">
        The apartment is <MissingRegistrationLink /> from {gapStartYear} onward.
      </Trans>
    </li>
    <li>
      <Trans id="timeline.copy.nonreg_end_rh_ends.destab_during_gap">
        The years of missing registration could mean that the apartment was
        destabilized, either legally or illegally, during the years of missing
        registration.
      </Trans>
    </li>
    <li>
      <Trans id="timeline.copy.nonreg_end_rh_ends.destab_ways_lead">
        Ways that the apartment could have been destabilized include:
      </Trans>
      <ul className="timeline-element__bullet-list">
        <li>
          <Trans id="timeline.copy.nonreg_end_rh_ends.explanation.tax">
            If the building participated in a <TaxExemptionProgramsLink /> like
            j51 or 421a, and that program expired during the years of missing
            registration. But the laws around tax exemptions and rent
            stabilization are complex, learn more here.
          </Trans>
        </li>
        <li>
          <Trans id="timeline.copy.nonreg_end_rh_ends.explanation.rehab">
            If the landlord made a <SubstantialRehabLink /> to the building
            during the years of missing registration. The landlord would have
            needed permission from the tenants on the lease to make a
            substantial rehabilitation and raise the rent.
          </Trans>
        </li>
      </ul>
    </li>
  </ol>
);
