import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SampleDataFlowGate } from "./SampleDataFlowGate";

vi.mock("../../../config/sampleDataFlow", () => ({
  isSampleDataFlowEnabled: vi.fn(),
}));

import { isSampleDataFlowEnabled } from "../../../config/sampleDataFlow";

describe("SampleDataFlowGate", () => {
  afterEach(() => {
    cleanup();
    vi.mocked(isSampleDataFlowEnabled).mockReset();
  });

  it("renders children when sample data flow is enabled", () => {
    vi.mocked(isSampleDataFlowEnabled).mockReturnValue(true);

    i18n.load("en", {});
    i18n.activate("en");

    render(
      <I18nProvider i18n={i18n}>
        <SampleDataFlowGate>
          <p>Catalog content</p>
        </SampleDataFlowGate>
      </I18nProvider>
    );

    expect(screen.getByText("Catalog content")).toBeTruthy();
  });

  it("shows not-found when sample data flow is disabled", () => {
    vi.mocked(isSampleDataFlowEnabled).mockReturnValue(false);

    i18n.load("en", {});
    i18n.activate("en");

    render(
      <I18nProvider i18n={i18n}>
        <SampleDataFlowGate>
          <p>Catalog content</p>
        </SampleDataFlowGate>
      </I18nProvider>
    );

    expect(screen.queryByText("Catalog content")).toBeNull();
    expect(screen.getByText("Page not found")).toBeTruthy();
  });
});
