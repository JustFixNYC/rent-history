import { Trans } from "@lingui/react/macro";

import { MissingRegistrationLink } from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { NonregMiddlePrehstpaFields } from "../nonregOverchargeFields";
import {
  MiddleRentIncreaseStep,
  MiddleStandardAllowableStep,
} from "./NonregMiddleOverchargeEvidence";

type NonregMiddlePrehstpaEvidenceProps = NonregMiddlePrehstpaFields;

const MissingRegBetweenYearsGlossaryStep = ({
  gapStartYear,
  gapEndYear,
}: Pick<NonregMiddlePrehstpaFields, "gapStartYear" | "gapEndYear">) => (
  <li>
    <Trans id="timeline.copy.nonreg_middle.missing_reg_between_years_glossary">
      The apartment is <MissingRegistrationLink /> from {gapStartYear} to{" "}
      {gapEndYear}.
    </Trans>
  </li>
);

const MiddleRentWithinAllowableDespiteMissingRegStep = ({
  postGapYear,
  previousYear,
  postGapRent,
}: Pick<
  NonregMiddlePrehstpaFields,
  "postGapYear" | "previousYear" | "postGapRent"
>) => {
  const formattedRent = formatTimelineCurrency(postGapRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_middle.rent_within_allowable_despite_missing_reg">
        The rent listed in your rent history in {postGapYear} is {formattedRent}
        , which is equal to, or less than, the amount the landlord could have
        raised the rent to. This suggests that the increases from {previousYear}{" "}
        to {postGapYear} stayed within the standard allowable rent increases,
        despite the missing registration.
      </Trans>
    </li>
  );
};

export const NonregMiddlePrehstpaEvidence = (
  props: NonregMiddlePrehstpaEvidenceProps
) => (
  <ol className="timeline-element__ordered-list">
    <MissingRegBetweenYearsGlossaryStep
      gapStartYear={props.gapStartYear}
      gapEndYear={props.gapEndYear}
    />
    <MiddleRentIncreaseStep {...props} />
    <MiddleStandardAllowableStep {...props} />
    <MiddleRentWithinAllowableDespiteMissingRegStep {...props} />
  </ol>
);
