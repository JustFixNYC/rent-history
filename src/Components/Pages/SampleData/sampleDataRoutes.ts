import { analyzePath } from "../../../routes/analyzeRoutes";

export function sampleDataPath(locale: string, scenarioId?: string): string {
  const subpath = scenarioId
    ? `sample-data/${encodeURIComponent(scenarioId)}`
    : "sample-data";
  return analyzePath(locale, subpath);
}
