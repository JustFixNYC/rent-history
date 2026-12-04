import { describe, expect, it } from "vitest";

import type { RhReportPropertyAddress } from "../../../api/account";

import { formatReportAddressFromApi } from "./formatReportAddressFromApi";

describe("formatReportAddressFromApi", () => {
  it("maps API fields to hero lines", () => {
    const propertyAddress: RhReportPropertyAddress = {
      street_address: "123 Main St",
      city_state_zip: "Manhattan New York 10001",
      apartment: "4B",
    };
    expect(formatReportAddressFromApi(propertyAddress)).toEqual({
      street: "123 Main St",
      unit: "4B",
      cityStateZip: "Manhattan New York 10001",
    });
  });

  it("returns null when no street or city line", () => {
    expect(
      formatReportAddressFromApi({
        street_address: null,
        city_state_zip: null,
        apartment: null,
      })
    ).toBeNull();
  });

  it("omits unit when apartment is blank", () => {
    expect(
      formatReportAddressFromApi({
        street_address: "123 Main St",
        city_state_zip: "Manhattan New York 10001",
        apartment: "  ",
      })
    ).toEqual({
      street: "123 Main St",
      unit: null,
      cityStateZip: "Manhattan New York 10001",
    });
  });
});
