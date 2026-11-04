import type { TimelinePillType } from "./TimelineElement";

export type TimelineFindingType =
  | "destab__viol__prehstpa"
  | "destab__hrvd__viol__prehstpa"
  | "destab__hrvd__no_viol__prehstpa"
  | "destab__no_viol__prehstpa"
  | "destab__no_viol__prev_overcharge__prehstpa"
  | "destab__no_viol__hrvd__prev_overcharge__prehstpa"
  | "destab__viol__posthstpa"
  | "nonreg__viol__prehstpa__new_tenant"
  | "nonreg__viol__prehstpa__same_tenant"
  | "nonreg__no_viol__same_tenant"
  | "increase__viol__prehstpa"
  | "increase__no_viol__prehstpa"
  | "nonreg__viol__posthstpa__new_tenant"
  | "nonreg__viol__posthstpa__overcharge"
  | "nonreg_middle__viol__prehstpa__overcharge"
  | "nonreg_middle__viol__posthstpa__overcharge"
  | "nonreg_middle__prehstpa"
  | "nonreg_middle__posthstpa"
  | "nonreg_end"
  | "nonreg_end__prehstpa"
  | "nonreg_end__posthstpa"
  | "nonreg_end__prefrent__posthstpa"
  | "nonreg_end__viol__prehstpa__overcharge"
  | "nonreg_end__viol__prehstpa__overcharge__new_tenant"
  | "nonreg_end_prefrent__viol__posthstpa__overcharge"
  | "nonreg_end_prefrent__viol__posthstpa__overcharge__new_tenant"
  | "nonreg_end_legal__viol__posthstpa__overcharge"
  | "nonreg__no_viol__posthstpa"
  | "increase_legal__viol__posthstpa"
  | "increase_pref__viol__posthstpa"
  | "increase_pref__no_viol__posthstpa"
  | "revoke_pref__viol__posthstpa"
  | "revoke_pref__no_viol__posthstpa"
  | "pref_421a__viol"
  | "missing_reg"
  | "temp_exemption"
  | "still_stab"
  | "destab__sub_rehab__posthstpa"
  | "no_finding"
  | "outdated__viol__prehstpa"
  | "outdated__viol__prehstpa__new_tenant"
  | "outdated__viol__posthstpa"
  | "outdated_pref__viol__posthstpa"
  | "outdated_pref__viol__posthstpa__new_tenant"
  | "expiredlease__viol"
  | "mismatch__viol";

export type TimelineTaxExemptionProgram = "421a" | "j51";

export type TimelineRentKind = "legal" | "preferential";

/** All fields optional; copy components assert values they need before use. */
export type TimelineElementData = {
  /** Present/analysis year from API (e.g. 2026 for RGB comparison). */
  current_year?: number;
  previous_year?: number;
  /** Document legal regulated rent. */
  legal_rent?: number;
  /** Document preferential rent. */
  pref_rent?: number;
  /** User-supplied current rent from rent questions. */
  current_rent?: number;
  previous_rent?: number;
  vacancy_amount?: number;
  longevity_amount?: number | null;
  iai_amount?: number;
  /** IAI noted on rent history document — alternate IAI list lead copy. */
  iai_noted_on_document?: boolean;
  /** Rent increase not explained by RGB cap alone (from API). */
  unexplained_amount?: number;
  /** Lease length phrase for RGB step, e.g. "1-year". */
  lease_term?: string;
  max_rent?: number;
  hrvd_amount?: number;
  rgb_increase_percentage?: number;
  /** Middle pre-HSTPA overcharge: tenancy change allows vacancy bonus example copy. */
  vacancy_bonus_confirmed?: boolean;
  /** Year of tenancy change for vacancy bonus example (when confirmed). */
  tenancy_change_year?: number;
  /** Rent after applying vacancy bonus in example copy. */
  rent_after_vacancy?: number;
  /** Previous tenancy duration in years (destab pre-HSTPA viol walkthrough). */
  previous_tenancy_years?: number;
  /** Combined vacancy + longevity bonus percent for destab pre-HSTPA viol copy. */
  vacancy_longevity_bonus_pct?: number;
  /** Rent after applying vacancy/longevity bonus scenario (destab pre-HSTPA viol). */
  rent_after_bonus?: number;
  /** Year of earlier overcharge-related potential violation (destab HRVD prev-overcharge). */
  prior_overcharge_violation_year?: number;
  program_start_year?: number;
  program?: TimelineTaxExemptionProgram | null;
  /** Last year present on uploaded rent history (BE). */
  year_last_registered?: number;
  /** When user saved current rent on RhHistory (ISO datetime). */
  current_rent_date?: string;
};

export type TimelineItem = {
  type: TimelineFindingType;
  year: number;
  end_year?: number;
  pills: TimelinePillType[];
  data: TimelineElementData;
};
