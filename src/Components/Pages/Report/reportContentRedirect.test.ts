import { describe, expect, it } from "vitest";

import { AccountApiError } from "../../../api/account";

import { reportContentRedirectStep } from "./reportContentRedirect";

describe("reportContentRedirectStep", () => {
  it("routes findings_not_initialized to findings-overview", () => {
    const error = new AccountApiError(400, {
      error: "Run analysis first.",
      error_code: "findings_not_initialized",
    });
    expect(reportContentRedirectStep("en", error)).toBe(
      "/en/analyze/findings-overview"
    );
  });

  it("routes combine pages validation to scanner", () => {
    const error = new AccountApiError(400, {
      error: "Combine pages first.",
      error_code: "validation_error",
    });
    expect(reportContentRedirectStep("en", error)).toBe("/en/analyze/scanner");
  });

  it("routes pending review validation to findings-review", () => {
    const error = new AccountApiError(400, {
      error: "Complete findings review first.",
      error_code: "validation_error",
    });
    expect(reportContentRedirectStep("en", error)).toBe(
      "/en/analyze/findings-review"
    );
  });

  it("routes other validation errors to findings-overview", () => {
    const error = new AccountApiError(400, {
      error: "Something else failed.",
      error_code: "validation_error",
    });
    expect(reportContentRedirectStep("en", error)).toBe(
      "/en/analyze/findings-overview"
    );
  });
});
