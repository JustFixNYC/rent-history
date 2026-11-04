import { Trans } from "@lingui/react/macro";

import {
  BaseRentLink,
  OverchargeDamagesLink,
} from "../../../GlossaryLink/glossaryTerms";

export const ImproperDestabilizationImplications = () => (
  <Trans id="timeline.implications.improper_destabilization">
    If this proves true, there is a chance your apartment was unlawfully or
    improperly destabilized, which means that your apartment could be returned
    to rent stabilization, and you may be entitled to <OverchargeDamagesLink />{" "}
    and your <BaseRentLink /> could be recalculated.
  </Trans>
);

export const DestabSubRehabPosthstpaImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.destab_sub_rehab_posthstpa.question">
        You now have specific reasons to question this destabilization.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.destab_sub_rehab_posthstpa.legal_remedy">
        If the landlord cannot prove the substantial rehabilitation, your
        apartment could be returned to rent stabilization, and you may have a
        right to reduce your <BaseRentLink /> and could even be owed{" "}
        <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const DestabilizationQuestionImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.destabilization_question">
        You now have specific reasons to question whether this destabilization
        was legal.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.destabilization_legal_remedy">
        If the landlord cannot prove that the destabilization was made legally,
        your apartment could be returned to rent stabilization, and you may have
        a right to reduce your <BaseRentLink /> and could even be owed{" "}
        <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const PosthstpaDestabImplications = () => (
  <Trans id="timeline.implications.posthstpa_destab">
    If there is no proof of a substantial rehabilitation or other reason for
    legitimate destabilization, there is a chance your apartment was unlawfully
    or improperly destabilized, which means that your apartment could be
    returned to rent stabilization, and you may be entitled to{" "}
    <OverchargeDamagesLink />, and your <BaseRentLink /> could be recalculated.
  </Trans>
);

export const NonregEndRhEndsImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.nonreg_end_rh_ends.question">
        You now have reason to question what happened during the years of
        missing registration, and if the apartment is still rent stabilized.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.nonreg_end_rh_ends.may_still_stab">
        If the landlord cannot prove legal destabilization during the years of
        missing registration, the apartment may still be rent stabilized.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const MissingRegistrationImplications = () => (
  <>
    <Trans id="timeline.implications.missing_registration">
      Unless your landlord can prove legal destabilization during the years of
      missing registration, your apartment may still be rent stabilized.
    </Trans>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.see_next_steps">
        See next steps you can take below.
      </Trans>
    </p>
  </>
);

export const PosthstpaMissingRegImplications = MissingRegistrationImplications;

export const ImproperOverchargeImplications = () => (
  <Trans id="timeline.implications.improper_overcharge">
    There is a chance your rent may have been unlawfully or improperly raised,
    which means that you could be entitled to <OverchargeDamagesLink /> and your{" "}
    <BaseRentLink /> could be recalculated.
  </Trans>
);

export const RgbOverchargeImplications = () => (
  <>
    <Trans id="timeline.implications.rgb_overcharge">
      Unless your landlord can prove the rent increase was legal, you may have
      been overcharged. If so, your <BaseRentLink /> could be recalculated and
      you could even be entitled to <OverchargeDamagesLink />.
    </Trans>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.see_next_steps">
        See next steps you can take below.
      </Trans>
    </p>
  </>
);

export const Program421aPrefImplications = () => (
  <Trans id="timeline.implications.program_421a_pref">
    It is illegal to offer a preferential rent during the first year of a
    building&apos;s participation in the 421a program, which means that your{" "}
    <BaseRentLink /> could be recalculated.
  </Trans>
);

export const PosthstpaRentIncreaseQuestionImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.posthstpa_rent_increase_question">
        You now have specific reasons to question whether this rent increase was
        legal.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.posthstpa_rent_increase_legal_remedy">
        If the landlord cannot prove that the rent increase was made legally,
        you may have a right to reduce your <BaseRentLink /> and could even be
        owed <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const MismatchViolImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.mismatch_viol_question">
        You now have specific reasons to question whether your current rent
        amount is legal.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.mismatch_viol_legal_remedy">
        If the landlord does not have a legal explanation for why they are
        charging you more than what is listed in your rent history, you may have
        a right to reduce your <BaseRentLink /> and could even be owed{" "}
        <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const NonregEndSameTenantOverchargeImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.nonreg_end_same_tenant_question">
        You now have specific reasons to question whether the rent increase
        during the years of missing registration was legal and if your apartment
        is still rent stabilized.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.posthstpa_rent_increase_legal_remedy">
        If the landlord cannot prove that the rent increase was made legally,
        you may have a right to reduce your <BaseRentLink /> and could even be
        owed <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const NonregEndNewTenantOverchargeImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.nonreg_end_new_tenant_question">
        You now have specific reasons to question whether the rent increase
        during the years of missing registration was legal.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.posthstpa_rent_increase_legal_remedy">
        If the landlord cannot prove that the rent increase was made legally,
        you may have a right to reduce your <BaseRentLink /> and could even be
        owed <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);

export const RevokePrefPosthstpaImplications = () => (
  <>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.revoke_pref_posthstpa_question">
        You now have specific reasons to question whether this rent amount was
        legal.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.revoke_pref_posthstpa_legal_remedy">
        If the landlord cannot prove that the removal of the preferential rent
        was legal, you may have a right to reduce your <BaseRentLink /> and
        could even be owed <OverchargeDamagesLink />.
      </Trans>
    </p>
    <p className="timeline-element__copy-paragraph">
      <Trans id="timeline.implications.review_next_steps">
        Review next steps you can take below.
      </Trans>
    </p>
  </>
);
