import type { NonregEndPrehstpaFields } from "../nonregOverchargeFields";
import { NonregEndStandardAllowableStep } from "./NonregEndOverchargeEvidence";
import { EndPrefRentIncreaseStep } from "./NonregEndPosthstpaOverchargeEvidence";
import {
  EndRentWithinAllowableDespiteMissingRegStep,
  MissingRegOnwardGlossaryStep,
} from "./NonregEndPrehstpaEvidence";

type NonregEndPrefrentPosthstpaEvidenceProps = NonregEndPrehstpaFields;

export const NonregEndPrefrentPosthstpaEvidence = (
  props: NonregEndPrefrentPosthstpaEvidenceProps
) => (
  <ol className="timeline-element__ordered-list">
    <MissingRegOnwardGlossaryStep gapStartYear={props.gapStartYear} />
    <EndPrefRentIncreaseStep {...props} />
    <NonregEndStandardAllowableStep {...props} />
    <EndRentWithinAllowableDespiteMissingRegStep {...props} />
  </ol>
);
