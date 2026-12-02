import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import * as findingsReviewHooks from "../../../api/account/hooks/findingsReview";
import * as sampleDataHooks from "../../../api/account/hooks/sampleData";
import * as rhSessionStorage from "../../../session/rhSessionStorage";

import SampleDataCatalogPage from "./SampleDataCatalogPage";

const TEST_ACCESS_TOKEN = "test-access-token";
const TEST_HISTORY_ID = "test-history-id";
const SCENARIO_ID = "destab_viol_prehstpa";

const { navigateMock, applyMutateAsync } = vi.hoisted(() => ({
  navigateMock: vi.fn(),
  applyMutateAsync: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

vi.mock("../../../session/rhSessionStorage", async () => {
  const actual = await vi.importActual<
    typeof import("../../../session/rhSessionStorage")
  >("../../../session/rhSessionStorage");
  return {
    ...actual,
    getRhAuthSession: vi.fn(),
    getRhHistoryId: vi.fn(),
    setRhHistoryId: vi.fn(),
  };
});

vi.mock("../../../api/account/hooks/findingsReview");

vi.mock("../../../api/account/hooks/sampleData", async () => {
  const actual = await vi.importActual<
    typeof import("../../../api/account/hooks/sampleData")
  >("../../../api/account/hooks/sampleData");
  return {
    ...actual,
    useRhSampleScenarios: vi.fn(),
    useRhSampleScenarioDetail: vi.fn(),
    useApplyRhSampleScenario: vi.fn(),
  };
});

vi.mock("../../../api/account/hooks/history", () => ({
  useCreateRhHistory: vi.fn(() => ({
    mutateAsync: vi.fn(),
  })),
}));

vi.mock("./useEnsureHistoryId", () => ({
  useEnsureHistoryId: () => ({
    historyId: TEST_HISTORY_ID,
    phase: "ready",
    errorMessage: null,
  }),
}));

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

let queryClient: QueryClient;

const mockAuthSession: rhSessionStorage.RhSessionAuth = {
  accessToken: TEST_ACCESS_TOKEN,
  refreshToken: "test-refresh-token",
  tokenType: "Bearer",
  scope: "read write",
  expiresAtMs: Date.now() + 60 * 60 * 1000,
  profile: {
    id: 1,
    phone_number: "15551234567",
  },
};

const listScenarios = {
  scenarios: [
    {
      id: SCENARIO_ID,
      label: "Pre-HSTPA destabilization (viol)",
      description: "Fixture scenario",
      expected_timeline_slugs: ["destab__viol__prehstpa"],
      expected_finding_types: ["HRVD"],
      review_notes: "Complete review before report.",
    },
  ],
};

const sampleDetail = {
  id: SCENARIO_ID,
  label: "Pre-HSTPA destabilization (viol)",
  description: "Fixture scenario",
  expected_timeline_slugs: ["destab__viol__prehstpa"],
  expected_finding_types: ["HRVD"],
  review_notes: "Complete review before report.",
  defaults: {
    address: "225 E 13TH ST",
    apartment: "3B",
    bbl: "1004520035",
    bin: "1012345",
  },
  meta: {
    lives_in_apt: true,
    current_rent: 2550,
    is_421a_rh: false,
    is_j51_rh: false,
    present_year: null,
  },
  rows: [
    {
      reg_year: 2005,
      apt_stat: "RS",
      legal_regulated_rent: 1000,
      prefer_rent: null,
    },
  ],
};

const renderCatalog = (initialEntry = "/en/analyze/sample-data") => {
  i18n.load("en", {});
  i18n.activate("en");

  return render(
    <QueryClientProvider client={queryClient}>
      <I18nProvider i18n={i18n}>
        <MemoryRouter initialEntries={[initialEntry]}>
          <Routes>
            <Route
              path="/:locale/analyze/sample-data"
              element={<SampleDataCatalogPage />}
            />
            <Route
              path="/:locale/analyze/sample-data/:scenarioId"
              element={<SampleDataCatalogPage />}
            />
          </Routes>
        </MemoryRouter>
      </I18nProvider>
    </QueryClientProvider>
  );
};

describe("SampleDataCatalogPage", () => {
  beforeEach(() => {
    queryClient = createTestQueryClient();
    navigateMock.mockReset();
    applyMutateAsync.mockReset();
    applyMutateAsync.mockResolvedValue({});

    vi.mocked(rhSessionStorage.getRhAuthSession).mockReturnValue(
      mockAuthSession
    );

    vi.mocked(sampleDataHooks.useRhSampleScenarios).mockReturnValue({
      data: listScenarios,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof sampleDataHooks.useRhSampleScenarios>);

    vi.mocked(sampleDataHooks.useRhSampleScenarioDetail).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof sampleDataHooks.useRhSampleScenarioDetail>);

    vi.mocked(sampleDataHooks.useApplyRhSampleScenario).mockReturnValue({
      mutateAsync: applyMutateAsync,
      isPending: false,
    } as unknown as ReturnType<typeof sampleDataHooks.useApplyRhSampleScenario>);

    vi.mocked(findingsReviewHooks.useRunRhAnalysis).mockReturnValue({
      mutate: vi.fn((_vars, options?: { onSuccess?: () => void }) =>
        options?.onSuccess?.()
      ),
      isPending: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof findingsReviewHooks.useRunRhAnalysis>);
  });

  afterEach(() => {
    cleanup();
  });

  it("shows registration preview after selecting an enabled timeline type", async () => {
    vi.mocked(sampleDataHooks.useRhSampleScenarioDetail).mockImplementation(
      ({ scenarioId, enabled }) =>
        ({
          data:
            enabled && scenarioId === SCENARIO_ID ? sampleDetail : undefined,
          isLoading: false,
          isError: false,
          error: null,
        }) as ReturnType<typeof sampleDataHooks.useRhSampleScenarioDetail>
    );

    const { container } = renderCatalog();
    expect(container.querySelector(".sample-data-catalog-page")).toBeTruthy();

    const typeSelect = document.getElementById(
      "sample-data-catalog-type-slug"
    ) as HTMLSelectElement;
    fireEvent.change(typeSelect, {
      target: { value: "destab__viol__prehstpa" },
    });

    await waitFor(() => {
      expect(screen.getByText("Registration years")).toBeTruthy();
    });
    expect(screen.getByText("2005")).toBeTruthy();
    expect(applyMutateAsync).not.toHaveBeenCalled();
  });

  it("applies scenario only when Use this scenario is clicked", async () => {
    vi.mocked(sampleDataHooks.useRhSampleScenarioDetail).mockReturnValue({
      data: sampleDetail,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof sampleDataHooks.useRhSampleScenarioDetail>);

    renderCatalog();

    const typeSelect = document.getElementById(
      "sample-data-catalog-type-slug"
    ) as HTMLSelectElement;
    fireEvent.change(typeSelect, {
      target: { value: "destab__viol__prehstpa" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Use this scenario/i }));

    await waitFor(() => {
      expect(applyMutateAsync).toHaveBeenCalledWith({
        accessToken: TEST_ACCESS_TOKEN,
        historyId: TEST_HISTORY_ID,
        scenarioId: SCENARIO_ID,
      });
    });

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith(
        `/en/analyze/sample-data/${SCENARIO_ID}`,
        { replace: true }
      );
    });
  });

  it("navigates to findings-overview when run analysis succeeds on deep link", async () => {
    vi.mocked(sampleDataHooks.useRhSampleScenarioDetail).mockReturnValue({
      data: sampleDetail,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof sampleDataHooks.useRhSampleScenarioDetail>);

    renderCatalog(`/en/analyze/sample-data/${SCENARIO_ID}`);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /run analysis/i })
      ).not.toBeDisabled();
    });

    fireEvent.click(screen.getByRole("button", { name: /run analysis/i }));

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith("/en/analyze/findings-overview");
    });
  });
});