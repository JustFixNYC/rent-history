import { FINDING_MODULES } from "../Components/Pages/FindingsReview/types/registry";

export const isSampleDataFlowEnabled = (): boolean =>
  import.meta.env.VITE_RH_ENABLE_SAMPLE_DATA === "true";

/** Finding types with registered review modules (sample flow can surface these). */
export const IMPLEMENTED_SAMPLE_FINDING_TYPES = new Set(
  Object.keys(FINDING_MODULES)
);
