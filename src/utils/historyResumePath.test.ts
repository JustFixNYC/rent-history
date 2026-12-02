import { describe, expect, it } from "vitest";

import { historyResumePath } from "./historyResumePath";

describe("historyResumePath", () => {
  it("maps APARTMENT_INFO to rent-questions route", () => {
    expect(
      historyResumePath("en", {
        last_step_reached: "APARTMENT_INFO",
        sample_scenario_id: null,
      })
    ).toBe("/en/analyze/rent-questions");
  });

  it("maps REPORT_GENERATION to the report route", () => {
    expect(
      historyResumePath("en", {
        last_step_reached: "REPORT_GENERATION",
        sample_scenario_id: null,
      })
    ).toBe("/en/analyze/report");
  });

  it("maps SAMPLE_DATA_PREVIEW with scenario id to sample preview route", () => {
    expect(
      historyResumePath("en", {
        last_step_reached: "SAMPLE_DATA_PREVIEW",
        sample_scenario_id: "destab_viol_prehstpa",
      })
    ).toBe("/en/analyze/sample-data/destab_viol_prehstpa");
  });

  it("falls back to confirm-address for null or unknown steps", () => {
    expect(
      historyResumePath("en", {
        last_step_reached: null,
        sample_scenario_id: null,
      })
    ).toBe("/en/analyze/confirm-address");
    expect(
      historyResumePath("es", {
        last_step_reached: "ADDRESS_CONFIRMATION",
        sample_scenario_id: null,
      })
    ).toBe("/es/analyze/confirm-address");
  });
});
