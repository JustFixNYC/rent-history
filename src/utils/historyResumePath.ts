import type { RhHistoryList } from "../api/account";
import { sampleDataPath } from "../Components/Pages/SampleData/sampleDataRoutes";
import { analyzePath } from "../routes/analyzeRoutes";

type LastStepReached = NonNullable<RhHistoryList["last_step_reached"]>;

export type HistoryResumeInput = Pick<
  RhHistoryList,
  "last_step_reached" | "sample_scenario_id"
>;

/**
 * Sub-path (without locale prefix) a user returns to when resuming an
 * in-progress rent history, keyed by the last flow step they reached.
 */
const RESUME_SUBPATH_BY_STEP: Partial<Record<LastStepReached, string>> = {
  ADDRESS_CONFIRMATION: "confirm-address",
  APARTMENT_INFO: "rent-questions",
  DOCUMENT_SCAN: "scanner",
  COMPILING: "compiling",
  SCAN_REVIEW: "scan-review",
  FINDINGS_OVERVIEW: "findings-overview",
  FINDINGS_REVIEW: "findings-review",
  REPORT: "report",
  REPORT_GENERATION: "report",
};

/** Fallback for histories with no (or an earlier) recorded step. */
const DEFAULT_RESUME_SUBPATH = "confirm-address";

function resolveHistoryInput(
  historyOrStep: HistoryResumeInput | RhHistoryList["last_step_reached"]
): HistoryResumeInput {
  if (
    historyOrStep !== null &&
    typeof historyOrStep === "object" &&
    ("last_step_reached" in historyOrStep ||
      "sample_scenario_id" in historyOrStep)
  ) {
    return historyOrStep;
  }

  return {
    last_step_reached: historyOrStep,
    sample_scenario_id: null,
  };
}

/**
 * Build the locale-prefixed route a user should land on when resuming a
 * history. Unknown or missing steps fall back to confirm-address.
 */
export function historyResumePath(
  locale: string,
  historyOrStep: HistoryResumeInput | RhHistoryList["last_step_reached"]
): string {
  const history = resolveHistoryInput(historyOrStep);

  if (
    history.sample_scenario_id &&
    history.last_step_reached === "SAMPLE_DATA_PREVIEW"
  ) {
    return sampleDataPath(locale, history.sample_scenario_id);
  }

  const subpath =
    (history.last_step_reached &&
      RESUME_SUBPATH_BY_STEP[history.last_step_reached]) ??
    DEFAULT_RESUME_SUBPATH;
  return analyzePath(locale, subpath);
}
