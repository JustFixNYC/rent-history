import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  applyRhSampleScenario,
  getRhSampleScenarioDetail,
  listRhSampleScenarios,
} from "../api";
import { accountQueryKeys } from "../queryKeys";
import type {
  RhFinding,
  RhFindingsStateResponse,
  RhReviewQueue,
} from "../types";

export type UseRhSampleScenariosParams = {
  accessToken: string | undefined;
  enabled?: boolean;
};

export const useRhSampleScenarios = ({
  accessToken,
  enabled = true,
}: UseRhSampleScenariosParams) =>
  useQuery({
    queryKey: accountQueryKeys.sampleScenarios(),
    queryFn: () => listRhSampleScenarios(accessToken!),
    enabled: Boolean(enabled && accessToken),
  });

export type UseRhSampleScenarioDetailParams = {
  accessToken: string | undefined;
  scenarioId: string | undefined;
  enabled?: boolean;
};

export const useRhSampleScenarioDetail = ({
  accessToken,
  scenarioId,
  enabled = true,
}: UseRhSampleScenarioDetailParams) =>
  useQuery({
    queryKey: accountQueryKeys.sampleScenarioDetail(scenarioId ?? ""),
    queryFn: () => getRhSampleScenarioDetail(accessToken!, scenarioId!),
    enabled: Boolean(enabled && accessToken && scenarioId),
  });

export const useApplyRhSampleScenario = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      accessToken,
      historyId,
      scenarioId,
      run_analysis,
    }: {
      accessToken: string;
      historyId: string;
      scenarioId?: string;
      run_analysis?: boolean;
    }) =>
      applyRhSampleScenario(accessToken, {
        history_id: historyId,
        run_analysis: run_analysis ?? false,
        ...(scenarioId !== undefined ? { scenario_id: scenarioId } : {}),
      }),
    onSuccess: (data, { historyId, scenarioId, run_analysis }) => {
      if (data.findings_current != null && data.review_queue != null) {
        queryClient.setQueryData<RhFindingsStateResponse>(
          accountQueryKeys.findingsState(historyId),
          {
            findings_current: data.findings_current as RhFinding[],
            review_queue: data.review_queue as RhReviewQueue,
          }
        );
      }
      if (scenarioId) {
        void queryClient.invalidateQueries({
          queryKey: accountQueryKeys.sampleScenarioDetail(scenarioId),
        });
      }
      if (scenarioId || run_analysis) {
        void queryClient.invalidateQueries({
          queryKey: accountQueryKeys.histories(),
        });
      }
    },
  });
};
