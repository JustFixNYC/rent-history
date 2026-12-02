import { useState } from "react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { useNavigate } from "react-router-dom";
import { Button, Pill } from "@justfixnyc/component-library";

import {
  isAccountApiError,
  useApplyRhSampleScenario,
  useCreateRhHistory,
  useRhSampleScenarios,
} from "../../../api/account";
import { IMPLEMENTED_SAMPLE_TIMELINE_SLUGS } from "../../../config/sampleDataFlow";
import {
  getRhAuthSession,
  setRhHistoryId,
} from "../../../session/rhSessionStorage";
import { SampleDataFlowProgress } from "../../AnalysisFlowProgress/SampleDataFlowProgress";
import { sampleDataPath } from "./sampleDataRoutes";
import { useEnsureHistoryId } from "./useEnsureHistoryId";

import "./SampleDataCatalogPage.scss";

const SampleDataCatalogPage = () => {
  const { i18n, _ } = useLingui();
  const navigate = useNavigate();
  const locale = i18n.locale;
  const accessToken = getRhAuthSession()?.accessToken;

  const {
    historyId,
    phase: historyPhase,
    errorMessage: historyError,
  } = useEnsureHistoryId();
  const { data, isLoading, isError, error } = useRhSampleScenarios({
    accessToken,
    enabled: historyPhase === "ready",
  });
  const applyScenario = useApplyRhSampleScenario();
  const createHistory = useCreateRhHistory();

  const [applyingScenarioId, setApplyingScenarioId] = useState<string | null>(
    null
  );
  const [actionError, setActionError] = useState<string | null>(null);

  const sampleDisabledOnServer =
    isError && isAccountApiError(error) && error.status === 404;

  const timelineSlugsForCard = (slugs: readonly string[]): string[] =>
    slugs.filter((slug) => IMPLEMENTED_SAMPLE_TIMELINE_SLUGS.has(slug));

  const handleSelectScenario = async (scenarioId: string) => {
    if (!accessToken || !historyId) return;

    setActionError(null);
    setApplyingScenarioId(scenarioId);

    try {
      await applyScenario.mutateAsync({
        accessToken,
        historyId,
        scenarioId,
      });
      navigate(sampleDataPath(locale, scenarioId));
    } catch (applyError) {
      if (
        isAccountApiError(applyError) &&
        applyError.errorCode === "validation_error"
      ) {
        try {
          const created = await createHistory.mutateAsync(accessToken);
          setRhHistoryId(created.id);
          await applyScenario.mutateAsync({
            accessToken,
            historyId: created.id,
            scenarioId,
          });
          navigate(sampleDataPath(locale, scenarioId));
          return;
        } catch (retryError) {
          setActionError(
            isAccountApiError(retryError)
              ? retryError.message
              : _(msg`Unable to apply this scenario. Please try again.`)
          );
          return;
        }
      }

      setActionError(
        isAccountApiError(applyError)
          ? applyError.status === 404
            ? _(msg`Sample data flow is not enabled on this server.`)
            : applyError.message
          : _(msg`Unable to apply this scenario. Please try again.`)
      );
    } finally {
      setApplyingScenarioId(null);
    }
  };

  return (
    <div className="sample-data-catalog-page">
      <section className="postscan-body">
        <SampleDataFlowProgress stepId="sample-data-choose" />

        {historyPhase === "creating" ? (
          <p>
            <Trans>Preparing your session…</Trans>
          </p>
        ) : null}

        {historyError ? <p role="alert">{historyError}</p> : null}

        {sampleDisabledOnServer ? (
          <p role="alert">
            <Trans>Sample data flow is not enabled on this server.</Trans>
          </p>
        ) : null}

        {isLoading && historyPhase === "ready" ? (
          <p>
            <Trans>Loading sample scenarios…</Trans>
          </p>
        ) : null}

        {actionError ? <p role="alert">{actionError}</p> : null}

        {data?.scenarios?.length ? (
          <ul className="sample-data-catalog-page__list">
            {data.scenarios.map((scenario) => {
              const isApplying = applyingScenarioId === scenario.id;
              const timelineChips = timelineSlugsForCard(
                scenario.expected_timeline_slugs
              );

              return (
                <li
                  key={scenario.id}
                  className="sample-data-catalog-page__card"
                >
                  <h2>{scenario.label}</h2>
                  <p>{scenario.description}</p>
                  {timelineChips.length > 0 ? (
                    <div className="sample-data-catalog-page__chips">
                      {timelineChips.map((slug) => (
                        <Pill key={slug} color="black">
                          {slug}
                        </Pill>
                      ))}
                    </div>
                  ) : null}
                  {scenario.expected_finding_types.length > 0 ? (
                    <p className="sample-data-catalog-page__findings-hint">
                      {_(msg`May surface in review:`)}{" "}
                      {scenario.expected_finding_types.join(", ")}
                    </p>
                  ) : null}
                  <Button
                    labelText={_(msg`Use this scenario`)}
                    onClick={() => handleSelectScenario(scenario.id)}
                    disabled={!historyId || isApplying}
                    size="small"
                  />
                </li>
              );
            })}
          </ul>
        ) : null}
      </section>
    </div>
  );
};

export default SampleDataCatalogPage;
