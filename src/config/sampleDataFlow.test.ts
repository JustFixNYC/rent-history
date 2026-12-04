import { afterEach, describe, expect, it, vi } from "vitest";

import {
  IMPLEMENTED_SAMPLE_FINDING_TYPES,
  IMPLEMENTED_SAMPLE_TIMELINE_SLUGS,
  isSampleDataFlowEnabled,
} from "./sampleDataFlow";

describe("isSampleDataFlowEnabled", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns true when VITE_RH_ENABLE_SAMPLE_DATA is true", () => {
    vi.stubEnv("VITE_RH_ENABLE_SAMPLE_DATA", "true");
    expect(isSampleDataFlowEnabled()).toBe(true);
  });

  it("returns false when env flag is absent or not true", () => {
    vi.stubEnv("VITE_RH_ENABLE_SAMPLE_DATA", "");
    expect(isSampleDataFlowEnabled()).toBe(false);
  });
});

describe("IMPLEMENTED_SAMPLE_TIMELINE_SLUGS", () => {
  it("includes destab__viol__prehstpa for v1", () => {
    expect(
      IMPLEMENTED_SAMPLE_TIMELINE_SLUGS.has("destab__viol__prehstpa")
    ).toBe(true);
  });
});

describe("IMPLEMENTED_SAMPLE_FINDING_TYPES", () => {
  it("includes HRVD", () => {
    expect(IMPLEMENTED_SAMPLE_FINDING_TYPES.has("HRVD")).toBe(true);
  });
});
