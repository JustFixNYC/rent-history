import { Trans } from "@lingui/react/macro";

import {
  DhcrLink,
  LegalRegulatedRentLink,
} from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import { PosthstpaViolationEvidenceIntro } from "./PosthstpaIncreaseViolationEvidence";

export type MismatchViolEvidenceProps = {
  rentAnswerYear: number;
  legalRent: number;
  currentRent: number;
};

export const MismatchViolEvidence = ({
  rentAnswerYear,
  legalRent,
  currentRent,
}: MismatchViolEvidenceProps) => {
  const formattedLegalRent = formatTimelineCurrency(legalRent);
  const formattedCurrentRent = formatTimelineCurrency(currentRent);

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <li>
          <Trans id="timeline.copy.mismatch.rh_legal_rent_step">
            The <LegalRegulatedRentLink /> listed in your rent history for{" "}
            {rentAnswerYear} is {formattedLegalRent}.
          </Trans>
        </li>
        <li>
          <Trans id="timeline.copy.mismatch.reported_rent_step">
            But, you let us know that the rent amount for {rentAnswerYear} was{" "}
            {formattedCurrentRent}.
          </Trans>
        </li>
        <li>
          <Trans id="timeline.copy.mismatch.dhcr_step">
            If the {formattedLegalRent} listed in your rent history in{" "}
            {rentAnswerYear} and the {formattedCurrentRent} you reported for{" "}
            {rentAnswerYear} are both accurate, then it is possible that your
            landlord may be charging you more than the amount they are reporting
            to New York&apos;s rent regulation agency, <DhcrLink />.
          </Trans>
        </li>
      </ol>
    </>
  );
};
