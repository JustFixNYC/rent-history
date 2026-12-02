export const isSampleDataFlowEnabled = (): boolean =>
  import.meta.env.VITE_RH_ENABLE_SAMPLE_DATA === "true";

/** Timeline slugs with live report copy in rent-history (v1). */
export const IMPLEMENTED_SAMPLE_TIMELINE_SLUGS = new Set([
  "destab__viol__prehstpa",
]);
