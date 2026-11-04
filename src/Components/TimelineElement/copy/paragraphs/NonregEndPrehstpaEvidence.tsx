import { Trans } from "@lingui/react/macro";

import { MissingRegistrationLink } from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { NonregEndPrehstpaFields } from "../nonregOverchargeFields";
import {
  NonregEndRentIncreaseStep,
  NonregEndStandardAllowableStep,
} from "./NonregEndOverchargeEvidence";

type NonregEndPrehstpaEvidenceProps = NonregEndPrehstpaFields;

export const MissingRegOnwardGlossaryStep = ({
  gapStartYear,
}: Pick<NonregEndPrehstpaFields, "gapStartYear">) => (
  <li>
    <Trans id="timeline.copy.nonreg_end.missing_reg_onward_glossary">
      The apartment is <MissingRegistrationLink /> from {gapStartYear} onward.
    </Trans>
  </li>
);

export const EndRentWithinAllowableDespiteMissingRegStep = ({
  rentAnswerYear,
  previousYear,
  currentRent,
}: Pick<
  NonregEndPrehstpaFields,
  "rentAnswerYear" | "previousYear" | "currentRent"
>) => {
  const formattedRent = formatTimelineCurrency(currentRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_end.rent_within_allowable_despite_missing_reg">
        The rent amount of {formattedRent} in {rentAnswerYear}, based on what
        you let us know, is equal to, or less than, the amount the landlord
        could have raised the rent to. This suggests that the rent increases
        from {previousYear} to {rentAnswerYear} stayed within the standard
        allowable rent increases, despite the missing registration.
      </Trans>
    </li>
  );
};

export const NonregEndPrehstpaEvidence = (
  props: NonregEndPrehstpaEvidenceProps
) => (
  <ol className="timeline-element__ordered-list">
    <MissingRegOnwardGlossaryStep gapStartYear={props.gapStartYear} />
    <NonregEndRentIncreaseStep {...props} />
    <NonregEndStandardAllowableStep {...props} />
    <EndRentWithinAllowableDespiteMissingRegStep {...props} />
  </ol>
);
