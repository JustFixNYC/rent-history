import { Trans } from "@lingui/react/macro";

import { SubstantialRehabLink } from "../../../GlossaryLink/glossaryTerms";

type DestabSubRehabPosthstpaEvidenceProps = {
  findingYear: number;
};

const ExplanationEvidenceIntro = () => (
  <p className="timeline-element__copy-paragraph timeline-element__copy-paragraph--intro">
    <Trans id="timeline.copy.increase_no_viol_prehstpa.explanation_intro">
      This section walks through the explanation step-by-step.
    </Trans>
  </p>
);

export const DestabSubRehabPosthstpaEvidence = ({
  findingYear,
}: DestabSubRehabPosthstpaEvidenceProps) => (
  <>
    <ExplanationEvidenceIntro />
    <ol className="timeline-element__ordered-list">
      <li>
        <Trans id="timeline.copy.destab_sub_rehab_posthstpa.exempt_step">
          The apartment was listed as exempt starting in {findingYear}, which
          means it was destabilized.
        </Trans>
      </li>
      <li>
        <Trans id="timeline.copy.destab_sub_rehab_posthstpa.rehab_explanation_lead">
          One possible explanation for the exemption is if a{" "}
          <SubstantialRehabLink /> (or &quot;SUB.REHAB&quot;) appears on your
          rent history in {findingYear}.
        </Trans>
        <ul className="timeline-element__bullet-list">
          <li>
            <Trans id="timeline.copy.destab_sub_rehab_posthstpa.rehab_permission">
              The landlord would have needed permission from the tenants on the
              lease to make a substantial rehabilitation and raise the rent.
            </Trans>
          </li>
          <li>
            <Trans id="timeline.copy.destab_sub_rehab_posthstpa.rehab_permanent_exempt">
              When a building is substantially rehabilitated, its apartments can
              become permanently exempt from rent stabilization because the
              building is treated as newly constructed.
            </Trans>
          </li>
          <li>
            <Trans id="timeline.copy.destab_sub_rehab_posthstpa.rehab_improper_destab">
              If you do not believe a substantial rehabilitation occurred, there
              is a chance your apartment was improperly destabilized.
            </Trans>
          </li>
        </ul>
      </li>
    </ol>
  </>
);
