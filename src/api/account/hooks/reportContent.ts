import { useQuery } from "@tanstack/react-query";

import { getRhHistoryReportContent } from "../api";
import { accountQueryKeys } from "../queryKeys";

export type UseRhReportContentParams = {
  accessToken: string | undefined;
  historyId: string | undefined;
  enabled?: boolean;
};

/**
 * `GET /rh/history/report-content` — report timeline and property address.
 *
 * @throws {AccountApiError} `findings_not_initialized` — analysis not run yet.
 * @throws {AccountApiError} `validation_error` — combine-pages, review queue, or bad query.
 */
export const useRhReportContent = ({
  accessToken,
  historyId,
  enabled = true,
}: UseRhReportContentParams) =>
  useQuery({
    queryKey: accountQueryKeys.reportContent(historyId ?? ""),
    queryFn: () => getRhHistoryReportContent(accessToken!, historyId!),
    enabled: Boolean(enabled && accessToken && historyId),
  });
