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

import SampleDataPreviewPage from "./SampleDataPreviewPage";

const TEST_ACCESS_TOKEN = "test-access-token";
const TEST_HISTORY_ID = "test-history-id";
const SCENARIO_ID = "destab_viol_prehstpa";

const { navigateMock } = vi.hoisted(() => ({
  navigateMock: vi.fn(),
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
  };
});

vi.mock("../../../api/account/hooks/sampleData");
vi.mock("../../../api/account/hooks/findingsReview");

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

describe("SampleDataPreviewPage", () => {
  beforeEach(() => {
    queryClient = createTestQueryClient();
    navigateMock.mockReset();
    vi.mocked(rhSessionStorage.getRhAuthSession).mockReturnValue(
      mockAuthSession
    );
    vi.mocked(rhSessionStorage.getRhHistoryId).mockReturnValue(TEST_HISTORY_ID);

    vi.mocked(sampleDataHooks.useRhSampleScenarioDetail).mockReturnValue({
      data: sampleDetail,
      isLoading: false,
      isError: false,
      error: null,
    } as ReturnType<typeof sampleDataHooks.useRhSampleScenarioDetail>);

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
    vi.clearAllMocks();
  });

  const renderPage = () => {
    i18n.load("en", {});
    i18n.activate("en");

    return render(
      <QueryClientProvider client={queryClient}>
        <I18nProvider i18n={i18n}>
          <MemoryRouter
            initialEntries={[`/en/analyze/sample-data/${SCENARIO_ID}`]}
          >
            <Routes>
              <Route
                path="/:locale/analyze/sample-data/:scenarioId"
                element={<SampleDataPreviewPage />}
              />
            </Routes>
          </MemoryRouter>
        </I18nProvider>
      </QueryClientProvider>
    );
  };

  it("navigates to findings-overview when run analysis succeeds", async () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: /run analysis/i }));

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith(
        "/en/analyze/findings-overview"
      );
    });
  });
});
