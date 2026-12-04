/** Root prefix for auth-provider account API (`/rh/*`) TanStack Query keys. */
const accountRoot = ["account"] as const;

export const accountQueryKeys = {
  all: accountRoot,
  scanPipelineStatus: (historyId: string) =>
    [...accountRoot, "scan-pipeline-status", historyId] as const,
  analysisPages: (historyId: string) =>
    [...accountRoot, "analysis-pages", historyId] as const,
  findingsState: (historyId: string) =>
    [...accountRoot, "findings-state", historyId] as const,
  reportContent: (historyId: string) =>
    [...accountRoot, "report-content", historyId] as const,
  profile: () => [...accountRoot, "profile"] as const,
  histories: () => [...accountRoot, "histories"] as const,
  sampleScenarios: () => [...accountRoot, "sample-scenarios"] as const,
  sampleScenarioDetail: (scenarioId: string) =>
    [...accountRoot, "sample-scenario", scenarioId] as const,
};
