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
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import * as reportContentHooks from "../../../api/account/hooks/reportContent";
import * as rhSessionStorage from "../../../session/rhSessionStorage";

import Report from "./Report";
import "./Report.scss";

const TEST_ACCESS_TOKEN = "test-access-token";
const TEST_HISTORY_ID = "test-history-id";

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

vi.mock("../../../api/account/hooks/reportContent");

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

const reportContentSuccess = {
  property_address: {
    street_address: "123 Main St",
    city_state_zip: "Manhattan New York 10001",
    apartment: "4B",
  },
  timeline_items: [],
};

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const renderReport = () => {
  i18n.load("en", {});
  i18n.activate("en");
  const queryClient = createTestQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/en/analyze/report"]}>
        <I18nProvider i18n={i18n}>
          <Report />
        </I18nProvider>
      </MemoryRouter>
    </QueryClientProvider>
  );
};

describe("Report", () => {
  beforeEach(() => {
    navigateMock.mockReset();
    vi.mocked(rhSessionStorage.getRhAuthSession).mockReturnValue(
      mockAuthSession
    );
    vi.mocked(rhSessionStorage.getRhHistoryId).mockReturnValue(TEST_HISTORY_ID);
    vi.mocked(reportContentHooks.useRhReportContent).mockReturnValue({
      data: reportContentSuccess,
      isLoading: false,
      isSuccess: true,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof reportContentHooks.useRhReportContent>);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders hero address from report-content when loaded", () => {
    renderReport();
    const address = screen.getByTestId("report-address");
    expect(address).toHaveTextContent("123 Main St");
    expect(address).toHaveTextContent("Apt 4B");
    expect(address).toHaveTextContent("Manhattan New York 10001");
  });

  it("shows address placeholder while report-content is loading", () => {
    vi.mocked(reportContentHooks.useRhReportContent).mockReturnValue({
      data: undefined,
      isLoading: true,
      isSuccess: false,
      isError: false,
      error: null,
    } as unknown as ReturnType<typeof reportContentHooks.useRhReportContent>);

    renderReport();
    expect(
      screen.getByTestId("report-address-placeholder")
    ).toBeInTheDocument();
  });

  it("opens email modal from hero CTA when content is ready", async () => {
    renderReport();
    fireEvent.click(screen.getByRole("button", { name: /Email PDF report/i }));
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  it("redirects on combine-pages validation error", async () => {
    const { AccountApiError } = await import("../../../api/account/errors");
    vi.mocked(reportContentHooks.useRhReportContent).mockReturnValue({
      data: undefined,
      isLoading: false,
      isSuccess: false,
      isError: true,
      error: new AccountApiError(400, {
        error: "Combine pages first.",
        error_code: "validation_error",
      }),
    } as unknown as ReturnType<typeof reportContentHooks.useRhReportContent>);

    renderReport();

    await waitFor(() => {
      expect(navigateMock).toHaveBeenCalledWith("/en/analyze/scanner", {
        replace: true,
      });
    });
  });
});
