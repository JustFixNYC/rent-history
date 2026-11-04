import { Trans } from "@lingui/react/macro";

import {
  SubstantialRehabLink,
  TaxExemptionProgramsLink,
} from "../../../GlossaryLink/glossaryTerms";
import { PosthstpaViolationEvidenceIntro } from "./PosthstpaIncreaseViolationEvidence";

type DestabViolPosthstpaEvidenceProps = {
  findingYear: number;
};

const ExemptStartingStep = ({
  findingYear,
}: DestabViolPosthstpaEvidenceProps) => (
  <li>
    <Trans id="timeline.copy.destab_posthstpa_viol.exempt_step">
      The apartment was listed as exempt starting in {findingYear}, which means
      it was destabilized.
    </Trans>
  </li>
);

const PossiblePathsLeadStep = ({
  findingYear,
}: DestabViolPosthstpaEvidenceProps) => (
  <li>
    <Trans id="timeline.copy.destab_posthstpa_viol.possible_paths_lead">
      It is possible that your apartment was destabilized in {findingYear}{" "}
      through the use of one of the following:
    </Trans>
  </li>
);

const TaxExplanationBullet = ({
  findingYear,
}: DestabViolPosthstpaEvidenceProps) => (
  <li>
    <Trans id="timeline.copy.destab_posthstpa_viol.explanation.tax">
      If the building participated in a <TaxExemptionProgramsLink /> like j51 or
      421a, and that program expired in {findingYear}. But the laws around tax
      exemptions and rent stabilization are complex, learn more here.
    </Trans>
  </li>
);

const RehabExplanationBullet = ({
  findingYear,
}: DestabViolPosthstpaEvidenceProps) => (
  <li>
    <Trans id="timeline.copy.destab_posthstpa_viol.explanation.rehab">
      If the landlord made a <SubstantialRehabLink /> to the building in{" "}
      {findingYear}. The landlord would have needed permission from you or other
      tenants on the lease to make a substantial rehabilitation and raise the
      rent.
    </Trans>
  </li>
);

const NoReasonsStep = () => (
  <li>
    <Trans id="timeline.copy.destab_posthstpa_viol.no_reasons_step">
      But, there are no reasons listed in your rent history to explain
      destabilization as a result of the above.
    </Trans>
  </li>
);

export const DestabViolPosthstpaEvidence = ({
  findingYear,
}: DestabViolPosthstpaEvidenceProps) => (
  <>
    <PosthstpaViolationEvidenceIntro />
    <ol className="timeline-element__ordered-list">
      <ExemptStartingStep findingYear={findingYear} />
      <PossiblePathsLeadStep findingYear={findingYear} />
    </ol>
    <ul className="timeline-element__bullet-list">
      <TaxExplanationBullet findingYear={findingYear} />
      <RehabExplanationBullet findingYear={findingYear} />
    </ul>
    <ol className="timeline-element__ordered-list">
      <NoReasonsStep />
    </ol>
  </>
);
