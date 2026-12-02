import { StrictMode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { I18nProvider } from "@lingui/react";
import { i18n } from "@lingui/core";
import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import * as accountApi from "../../../api/account/api";
import {
  clearRhAuthSession,
  getRhHistoryId,
  setRhAuthSession,
} from "../../../session/rhSessionStorage";
import { useEnsureHistoryId } from "./useEnsureHistoryId";

vi.mock("../../../api/account/api", async () => {
  const actual = await vi.importActual<
    typeof import("../../../api/account/api")
  >("../../../api/account/api");
  return {
    ...actual,
    createRhHistory: vi.fn(),
  };
});

const testHistoryId = "11111111-1111-4111-8111-111111111111";

const tokenPayload = {
  access_token: "access-token",
  refresh_token: "refresh-token",
  token_type: "Bearer",
  expires_in: 300,
  scope: "read write",
  profile: {
    id: 1,
    phone_number: "15554443333",
  },
};

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <StrictMode>
      <I18nProvider i18n={i18n}>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </I18nProvider>
    </StrictMode>
  );
};

describe("useEnsureHistoryId", () => {
  beforeEach(() => {
    i18n.load("en", {});
    i18n.activate("en");
    window.sessionStorage.clear();
    setRhAuthSession(tokenPayload);
    vi.mocked(accountApi.createRhHistory).mockResolvedValue({
      id: testHistoryId,
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    window.sessionStorage.clear();
    clearRhAuthSession();
  });

  it("reaches ready under StrictMode after createRhHistory succeeds", async () => {
    const { result } = renderHook(() => useEnsureHistoryId(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.phase).toBe("ready");
    });

    expect(result.current.historyId).toBe(testHistoryId);
    expect(getRhHistoryId()).toBe(testHistoryId);
    expect(accountApi.createRhHistory).toHaveBeenCalledTimes(1);
    expect(accountApi.createRhHistory).toHaveBeenCalledWith("access-token");
  });
});