import { useState, useEffect, useMemo } from "react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { useNavigate } from "react-router-dom";

import type { ReportPdfLocale } from "../../../api/account";
import { useRhReportContent } from "../../../api/account/hooks/reportContent";
import {
  getRhAuthSession,
  getRhHistoryId,
} from "../../../session/rhSessionStorage";
import type { ReportEmailFormOutcome } from "./ReportEmailForm";
import { ReportEmailModal } from "./ReportEmailModal";
import { formatReportAddressFromApi } from "./formatReportAddressFromApi";
import { reportContentRedirectStep } from "./reportContentRedirect";
import { ReportHeroSection } from "./ReportHeroSection";
import { ReportInlineDisclaimer } from "./ReportInlineDisclaimer";
import { ReportNextStepsSection } from "./ReportNextStepsSection";
import { ReportTakeawaysSection } from "./ReportTakeawaysSection";
import { ReportTimelineSection } from "./ReportTimelineSection";
import { rhTimelineItemsToTimelineItems } from "./toTimelineItems";
import "./Report.scss";

const toReportPdfLocale = (locale: string): ReportPdfLocale =>
  locale === "es" ? "es" : "en";

const Report: React.FC = () => {
  const { i18n, _ } = useLingui();
  const navigate = useNavigate();
  const session = getRhAuthSession();
  const historyId = getRhHistoryId();
  const accessToken = session?.accessToken;

  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailStatusMessage, setEmailStatusMessage] = useState<string | null>(
    null
  );
  const [emailStatusTone, setEmailStatusTone] = useState<"success" | "error">(
    "success"
  );

  const reportContentQuery = useRhReportContent({
    accessToken,
    historyId: historyId ?? undefined,
    enabled: Boolean(accessToken && historyId),
  });

  const redirectPath = useMemo(
    () =>
      reportContentQuery.isError
        ? reportContentRedirectStep(i18n.locale, reportContentQuery.error)
        : null,
    [i18n.locale, reportContentQuery.error, reportContentQuery.isError]
  );

  useEffect(() => {
    if (redirectPath) {
      navigate(redirectPath, { replace: true });
    }
  }, [navigate, redirectPath]);

  const heroAddress = useMemo(() => {
    if (!reportContentQuery.isSuccess) {
      return undefined;
    }
    return formatReportAddressFromApi(reportContentQuery.data.property_address);
  }, [reportContentQuery.data, reportContentQuery.isSuccess]);

  const timelineItems = useMemo(() => {
    if (!reportContentQuery.isSuccess) {
      return undefined;
    }
    return rhTimelineItemsToTimelineItems(
      reportContentQuery.data.timeline_items
    );
  }, [reportContentQuery.data, reportContentQuery.isSuccess]);

  const onEmailOutcome = (outcome: ReportEmailFormOutcome) => {
    switch (outcome.type) {
      case "success":
        setEmailModalOpen(false);
        setEmailStatusTone("success");
        setEmailStatusMessage(
          _(
            msg`Your report was emailed successfully. You can email it again from this page if needed.`
          )
        );
        break;
      case "email_failed":
        setEmailModalOpen(false);
        setEmailStatusTone("error");
        setEmailStatusMessage(outcome.message);
        break;
      case "pdf_failed":
        setEmailModalOpen(false);
        setEmailStatusTone("error");
        setEmailStatusMessage(outcome.message);
        break;
      case "request_failed":
        setEmailStatusMessage(null);
        break;
    }
  };

  if (!accessToken) {
    return (
      <div id="report-page">
        <ReportHeroSection emailDisabled />
        <p className="report-page__error report-page__gate-error">
          <Trans>Please sign in to generate your report.</Trans>
        </p>
      </div>
    );
  }

  if (!historyId) {
    return (
      <div id="report-page">
        <ReportHeroSection emailDisabled />
        <p className="report-page__error report-page__gate-error">
          <Trans>
            No rent history session was found. Complete the upload flow first,
            then return to this page.
          </Trans>
        </p>
      </div>
    );
  }

  if (redirectPath) {
    return null;
  }

  const pdfLocale = toReportPdfLocale(i18n.locale);
  const contentReady = reportContentQuery.isSuccess;

  return (
    <div id="report-page">
      <ReportHeroSection
        onEmailClick={() => {
          setEmailStatusMessage(null);
          setEmailModalOpen(true);
        }}
        emailDisabled={!contentReady}
        address={heroAddress}
        addressLoading={reportContentQuery.isLoading}
        emailStatusMessage={emailStatusMessage}
        emailStatusTone={emailStatusTone}
      />
      <ReportTakeawaysSection />
      <ReportInlineDisclaimer />
      <ReportTimelineSection
        items={timelineItems}
        timelineLoading={reportContentQuery.isLoading}
      />
      <ReportNextStepsSection />

      {reportContentQuery.isError && !redirectPath ? (
        <p className="report-page__error" role="alert">
          <Trans>Unable to load your report. Please try again.</Trans>
        </p>
      ) : null}

      <ReportEmailModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        accessToken={accessToken}
        historyId={historyId}
        locale={pdfLocale}
        onOutcome={onEmailOutcome}
        onSubmitStart={() => setEmailStatusMessage(null)}
      />
    </div>
  );
};

export default Report;
