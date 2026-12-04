import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  applyRhSampleScenario,
  getRhSampleScenarioDetail,
  listRhSampleScenarios,
} from "../api";
import { accountQueryKeys } from "../queryKeys";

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
    }: {
      accessToken: string;
      historyId: string;
      scenarioId: string;
    }) =>
      applyRhSampleScenario(accessToken, {
        history_id: historyId,
        scenario_id: scenarioId,
      }),
    onSuccess: (_data, { scenarioId }) => {
      void queryClient.invalidateQueries({
        queryKey: accountQueryKeys.sampleScenarioDetail(scenarioId),
      });
      void queryClient.invalidateQueries({
        queryKey: accountQueryKeys.histories(),
      });
    },
  });
};
