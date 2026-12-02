import { useEffect, useMemo, useRef, useState } from "react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { useNavigate, useParams } from "react-router-dom";
import { Button, SelectButton } from "@justfixnyc/component-library";

import {
  isAccountApiError,
  useApplyRhSampleScenario,
  useCreateRhHistory,
  useRhSampleScenarioDetail,
  useRhSampleScenarios,
} from "../../../api/account";
import { useRunRhAnalysis } from "../../../api/account/hooks/findingsReview";
import {
  getRhAuthSession,
  setRhHistoryId,
} from "../../../session/rhSessionStorage";
import { analyzePath } from "../../../routes/analyzeRoutes";
import { SampleDataFlowProgress } from "../../AnalysisFlowProgress/SampleDataFlowProgress";
import { sampleDataPath } from "./sampleDataRoutes";
import { useEnsureHistoryId } from "./useEnsureHistoryId";
import {
  ALL_SAMPLE_FINDING_TYPE_SLUGS,
  ALL_SAMPLE_TIMELINE_TYPE_SLUGS,
  getFindingTypeOptionState,
  getTimelineTypeOptionState,
  resolveCatalogSelectionFromScenarioId,
  resolveScenariosForSelection,
  type SampleCatalogSelectionMode,
  type TypeOptionState,
} from "./sampleDataCatalogLogic";
import { SampleScenarioCatalogPreview } from "./SampleScenarioCatalogPreview";

import "./SampleDataCatalogPage.scss";

const disabledReasonTitle = (
  state: TypeOptionState,
  labels: {
    noFixture: string;
    uiNotReady: string;
  }
): string | undefined => {
  if (state.kind === "enabled") return undefined;
  return state.reason === "no_fixture"
    ? labels.noFixture
    : labels.uiNotReady;
};

const SampleDataCatalogPage = () => {
  const { i18n, _ } = useLingui();
  const navigate = useNavigate();
  const { scenarioId: routeScenarioId } = useParams<{ scenarioId?: string }>();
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
  const runAnalysis = useRunRhAnalysis();

  const [selectionMode, setSelectionMode] =
    useState<SampleCatalogSelectionMode>("timeline");
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [variantScenarioId, setVariantScenarioId] = useState<string>("");
  const [applyingScenarioId, setApplyingScenarioId] = useState<string | null>(
    null
  );
  const [appliedScenarioId, setAppliedScenarioId] = useState<string | null>(
    null
  );
  const [actionError, setActionError] = useState<string | null>(null);
  const deepLinkInitializedFor = useRef<string | null>(null);

  const scenarios = data?.scenarios ?? [];

  const runAnalysisError =
    runAnalysis.isError && isAccountApiError(runAnalysis.error)
      ? runAnalysis.error.errorCode === "analysis_already_run"
        ? _(
            msg`This history already ran analysis—start a new sample session from Account.`
          )
        : runAnalysis.error.message
      : runAnalysis.isError
      ? _(msg`Unable to run analysis. Please try again.`)
      : null;

  useEffect(() => {
    if (!routeScenarioId || scenarios.length === 0) {
      return;
    }
    if (deepLinkInitializedFor.current === routeScenarioId) {
      return;
    }
    const selection = resolveCatalogSelectionFromScenarioId(
      scenarios,
      routeScenarioId
    );
    if (!selection) {
      return;
    }
    deepLinkInitializedFor.current = routeScenarioId;
    setSelectionMode(selection.mode);
    setSelectedSlug(selection.selectedSlug);
    setVariantScenarioId(selection.variantScenarioId ?? "");
    setAppliedScenarioId(routeScenarioId);
  }, [routeScenarioId, scenarios]);

  const disabledLabels = useMemo(
    () => ({
      noFixture: _(msg`No sample fixture yet`),
      uiNotReady: _(msg`Report or review UI not ready`),
    }),
    [_]
  );

  const matchingScenarios = useMemo(
    () =>
      resolveScenariosForSelection(
        selectionMode,
        scenarios,
        selectedSlug || null
      ),
    [selectionMode, scenarios, selectedSlug]
  );

  const resolvedScenarioId = useMemo(() => {
    if (matchingScenarios.length === 0) return null;
    if (matchingScenarios.length === 1) return matchingScenarios[0].id;
    const picked = matchingScenarios.find((s) => s.id === variantScenarioId);
    return picked?.id ?? null;
  }, [matchingScenarios, variantScenarioId]);

  const resolvedSummary = useMemo(
    () => scenarios.find((s) => s.id === resolvedScenarioId) ?? null,
    [scenarios, resolvedScenarioId]
  );

  const { data: previewDetail, isLoading: previewLoading } =
    useRhSampleScenarioDetail({
      accessToken,
      scenarioId: resolvedScenarioId ?? undefined,
      enabled: historyPhase === "ready" && Boolean(resolvedScenarioId),
    });

  const sampleDisabledOnServer =
    isError && isAccountApiError(error) && error.status === 404;

  const slugOptions =
    selectionMode === "timeline"
      ? ALL_SAMPLE_TIMELINE_TYPE_SLUGS
      : ALL_SAMPLE_FINDING_TYPE_SLUGS;

  const handleModeChange = (mode: SampleCatalogSelectionMode) => {
    setSelectionMode(mode);
    setSelectedSlug("");
    setVariantScenarioId("");
    setAppliedScenarioId(null);
  };

  const handleSlugChange = (slug: string) => {
    setSelectedSlug(slug);
    setVariantScenarioId("");
    setAppliedScenarioId(null);
  };

  const handleRunAnalysis = () => {
    if (!accessToken || !historyId) return;

    runAnalysis.mutate(
      { accessToken, historyId },
      {
        onSuccess: () => {
          navigate(analyzePath(locale, "findings-overview"));
        },
      }
    );
  };

  const syncAppliedScenarioUrl = (scenarioId: string) => {
    const path = sampleDataPath(locale, scenarioId);
    if (window.location.pathname !== path) {
      navigate(path, { replace: true });
    }
  };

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
      setAppliedScenarioId(scenarioId);
      syncAppliedScenarioUrl(scenarioId);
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
          setAppliedScenarioId(scenarioId);
          syncAppliedScenarioUrl(scenarioId);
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

        {scenarios.length > 0 && historyPhase === "ready" && !sampleDisabledOnServer ? (
          <div className="sample-data-catalog-page__picker">
            <fieldset className="sample-data-catalog-page__mode">
              <legend>
                <Trans>Filter by</Trans>
              </legend>
              <div
                className="sample-data-catalog-page__mode-toggle"
                role="radiogroup"
                aria-label={_(msg`Sample data filter category`)}
              >
                <SelectButton
                  id="sample-data-catalog-mode-timeline"
                  name="sample-data-catalog-mode"
                  className="sample-data-catalog-page__mode-option"
                  labelText={_(msg`Timeline element type`)}
                  value="timeline"
                  checked={selectionMode === "timeline"}
                  onChange={() => handleModeChange("timeline")}
                />
                <SelectButton
                  id="sample-data-catalog-mode-finding"
                  name="sample-data-catalog-mode"
                  className="sample-data-catalog-page__mode-option"
                  labelText={_(msg`Finding type`)}
                  value="finding"
                  checked={selectionMode === "finding"}
                  onChange={() => handleModeChange("finding")}
                />
              </div>
            </fieldset>

            <div className="sample-data-catalog-page__type-select">
              <label htmlFor="sample-data-catalog-type-slug">
                {selectionMode === "timeline" ? (
                  <Trans>Timeline element type</Trans>
                ) : (
                  <Trans>Finding type</Trans>
                )}
              </label>
              <select
                id="sample-data-catalog-type-slug"
                className="sample-data-catalog-page__select"
                value={selectedSlug}
                onChange={(event) => handleSlugChange(event.target.value)}
              >
                <option value="">
                  {_(msg`Select a type…`)}
                </option>
                {slugOptions.map((slug) => {
                  const state =
                    selectionMode === "timeline"
                      ? getTimelineTypeOptionState(scenarios, slug)
                      : getFindingTypeOptionState(scenarios, slug);
                  const disabled = state.kind === "disabled";
                  return (
                    <option
                      key={slug}
                      value={slug}
                      disabled={disabled}
                      title={disabledReasonTitle(state, disabledLabels)}
                    >
                      {slug}
                    </option>
                  );
                })}
              </select>
              <p className="sample-data-catalog-page__select-hint">
                <Trans>
                  Unavailable types are disabled (no fixture or UI not ready).
                </Trans>
              </p>
            </div>

            {matchingScenarios.length > 1 ? (
              <div className="sample-data-catalog-page__type-select">
                <label htmlFor="sample-data-catalog-scenario-variant">
                  <Trans>Scenario variant</Trans>
                </label>
                <select
                  id="sample-data-catalog-scenario-variant"
                  className="sample-data-catalog-page__select"
                  value={variantScenarioId}
                  onChange={(event) => {
                    setVariantScenarioId(event.target.value);
                    setAppliedScenarioId(null);
                  }}
                >
                  <option value="">
                    {_(msg`Select a scenario…`)}
                  </option>
                  {matchingScenarios.map((scenario) => (
                    <option key={scenario.id} value={scenario.id}>
                      {scenario.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {resolvedSummary ? (
              <article className="sample-data-catalog-page__summary">
                <h2>{resolvedSummary.label}</h2>
                <p>{resolvedSummary.description}</p>
                {resolvedSummary.review_notes ? (
                  <p className="sample-data-catalog-page__review-notes">
                    {resolvedSummary.review_notes}
                  </p>
                ) : null}
              </article>
            ) : null}

            {resolvedScenarioId && previewLoading ? (
              <p>
                <Trans>Loading preview…</Trans>
              </p>
            ) : null}

            {previewDetail ? (
              <SampleScenarioCatalogPreview scenario={previewDetail} />
            ) : null}

            <div className="sample-data-catalog-page__actions">
              <Button
                labelText={_(msg`Use this scenario`)}
                onClick={() => {
                  if (resolvedScenarioId) {
                    void handleSelectScenario(resolvedScenarioId);
                  }
                }}
                disabled={
                  !historyId ||
                  !resolvedScenarioId ||
                  applyingScenarioId === resolvedScenarioId ||
                  appliedScenarioId === resolvedScenarioId
                }
                size="small"
              />
              <Button
                labelText={_(msg`Run analysis`)}
                onClick={handleRunAnalysis}
                disabled={
                  !historyId ||
                  !resolvedScenarioId ||
                  appliedScenarioId !== resolvedScenarioId ||
                  runAnalysis.isPending
                }
                size="small"
              />
            </div>

            {runAnalysisError ? (
              <p
                role="alert"
                className="sample-data-catalog-page__error"
              >
                {runAnalysisError}
              </p>
            ) : null}
          </div>
        ) : null}

        {historyPhase === "ready" &&
        !sampleDisabledOnServer &&
        !isLoading &&
        scenarios.length === 0 ? (
          <p>
            <Trans>No sample scenarios are available.</Trans>
          </p>
        ) : null}
      </section>
    </div>
  );
};

export default SampleDataCatalogPage;