import { Trans } from "@lingui/react/macro";

import { PreferentialRentLink } from "../../../GlossaryLink/glossaryTerms";
import { formatTimelineCurrency } from "../../format";
import type { NonregEndOverchargeFields } from "../nonregOverchargeFields";
import type { NonregEndOverchargeTenant } from "./NonregEndOverchargeEvidence";
import {
  EndIaiExplanationBullet,
  EndRehabExplanationBullet,
  EndTaxExplanationBullet,
  NonregEndMissingRegOnwardStep,
  NonregEndRentIncreaseStep,
  NonregEndStandardAllowableStep,
} from "./NonregEndOverchargeEvidence";
import {
  PosthstpaViolationEvidenceIntro,
  UnexplainedAmountStep,
} from "./PosthstpaIncreaseViolationEvidence";

export type NonregEndPosthstpaRentStepKind = "preferential" | "legal";

type NonregEndPosthstpaOverchargeEvidenceProps = NonregEndOverchargeFields & {
  rentStepKind: NonregEndPosthstpaRentStepKind;
  tenant: NonregEndOverchargeTenant;
};

export const EndPrefRentIncreaseStep = ({
  previousYear,
  rentAnswerYear,
  previousRent,
  currentRent,
}: Pick<
  NonregEndOverchargeFields,
  "previousYear" | "rentAnswerYear" | "previousRent" | "currentRent"
>) => {
  const formattedPrevious = formatTimelineCurrency(previousRent);
  const formattedCurrent = formatTimelineCurrency(currentRent);

  return (
    <li>
      <Trans id="timeline.copy.nonreg_end.rent_increase_step.pref">
        The <PreferentialRentLink /> listed in your rent history increased from{" "}
        {formattedPrevious} in {previousYear} to {formattedCurrent} in{" "}
        {rentAnswerYear}, based on what you let us know.
      </Trans>
    </li>
  );
};

const PosthstpaExplanationsLead = () => (
  <li>
    <Trans id="timeline.copy.outdated.posthstpa_explanations_lead">
      Possible explanations for the large rent increase include:
    </Trans>
  </li>
);

export const NonregEndPosthstpaOverchargeEvidence = (
  props: NonregEndPosthstpaOverchargeEvidenceProps
) => {
  const { rentStepKind, tenant, unexplainedAmount } = props;

  return (
    <>
      <PosthstpaViolationEvidenceIntro />
      <ol className="timeline-element__ordered-list">
        <NonregEndMissingRegOnwardStep gapStartYear={props.gapStartYear} />
        {rentStepKind === "preferential" ? (
          <EndPrefRentIncreaseStep {...props} />
        ) : (
          <NonregEndRentIncreaseStep {...props} />
        )}
        <NonregEndStandardAllowableStep {...props} />
        <UnexplainedAmountStep unexplainedAmount={unexplainedAmount} />
        <PosthstpaExplanationsLead />
      </ol>
      <ul className="timeline-element__bullet-list">
        <EndIaiExplanationBullet tenant={tenant} />
        <EndTaxExplanationBullet />
        <EndRehabExplanationBullet tenant={tenant} />
      </ul>
    </>
  );
};
