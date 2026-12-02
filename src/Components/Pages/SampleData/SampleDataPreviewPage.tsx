import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@justfixnyc/component-library";

import {
  isAccountApiError,
  useRhSampleScenarioDetail,
} from "../../../api/account";
import { useRunRhAnalysis } from "../../../api/account/hooks/findingsReview";
import {
  getRhAuthSession,
  getRhHistoryId,
} from "../../../session/rhSessionStorage";
import { analyzePath } from "../../../routes/analyzeRoutes";
import { SampleDataFlowProgress } from "../../AnalysisFlowProgress/SampleDataFlowProgress";
import { sampleDataPath } from "./sampleDataRoutes";
import { SampleRowsPreview } from "./SampleRowsPreview";

import "./SampleDataPreviewPage.scss";

const SampleDataPreviewPage = () => {
  const { i18n, _ } = useLingui();
  const navigate = useNavigate();
  const { scenarioId } = useParams<{ scenarioId: string }>();
  const locale = i18n.locale;
  const accessToken = getRhAuthSession()?.accessToken;
  const historyId = getRhHistoryId();

  const { data, isLoading, isError, error } = useRhSampleScenarioDetail({
    accessToken,
    scenarioId,
  });
  const runAnalysis = useRunRhAnalysis();

  const serverSampleDisabled =
    isError && isAccountApiError(error) && error.status === 404;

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

  return (
    <div className="sample-data-preview-page">
      <section className="postscan-body">
        <SampleDataFlowProgress stepId="sample-data-preview" />

        {isLoading ? (
          <p>
            <Trans>Loading preview…</Trans>
          </p>
        ) : null}

        {serverSampleDisabled ? (
          <p role="alert">
            <Trans>Sample data flow is not enabled on this server.</Trans>
          </p>
        ) : null}

        {isError && !serverSampleDisabled ? (
          <p role="alert">
            <Trans>Unable to load this scenario.</Trans>
          </p>
        ) : null}

        {data ? (
          <>
            <SampleRowsPreview rows={data.rows} />

            <details className="sample-data-preview-page__meta">
              <summary>
                <Trans>Address and rent answers</Trans>
              </summary>
              <dl>
                <div>
                  <dt>
                    <Trans>Address</Trans>
                  </dt>
                  <dd>
                    {data.defaults.address}, Apt {data.defaults.apartment}
                  </dd>
                </div>
                <div>
                  <dt>
                    <Trans>Current rent</Trans>
                  </dt>
                  <dd>{data.meta.current_rent ?? "—"}</dd>
                </div>
                <div>
                  <dt>
                    <Trans>Lives in apartment</Trans>
                  </dt>
                  <dd>{data.meta.lives_in_apt ? "Yes" : "No"}</dd>
                </div>
              </dl>
              {data.review_notes ? (
                <p className="sample-data-preview-page__review-notes">
                  {data.review_notes}
                </p>
              ) : null}
            </details>

            <div className="sample-data-preview-page__actions">
              <Button
                labelText={_(msg`Choose another scenario`)}
                variant="secondary"
                onClick={() => navigate(sampleDataPath(locale))}
              />
              <Button
                labelText={_(msg`Run analysis`)}
                onClick={handleRunAnalysis}
                disabled={!historyId || runAnalysis.isPending}
              />
            </div>

            {runAnalysisError ? (
              <p role="alert" className="sample-data-preview-page__error">
                {runAnalysisError}
              </p>
            ) : null}
          </>
        ) : null}
      </section>
    </div>
  );
};

export default SampleDataPreviewPage;
