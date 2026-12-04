import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { LinkStyledButton } from "@justfixnyc/component-library";

import { StepNumberBadge } from "../../StepNumberBadge/StepNumberBadge";
import { FlowNav } from "../../FlowNav";

import "./PreScanScreen.scss";

const SCAN_TIPS = [
  msg`Place each page on a flat surface and flatten any folds or curls as much as possible.`,
  msg`Make sure the room is well-lit and that the document is fully visible.`,
  msg`When your camera recognizes the page, it will take a photo automatically.`,
  msg`Repeat for each page. Then tap "Done" to continue.`,
] as const;

export type PreScanScreenVariant = "default" | "postCompileReturn";

export type PreScanScreenProps = {
  onBack: () => void;
  onStartScanning: () => void;
  /** When `postCompileReturn`, opens Skip/Re-scan modal instead of launching scanner. */
  onSkipOrRescan?: () => void;
  onUploadFilesInstead?: () => void;
  uploadDisabled?: boolean;
  variant?: PreScanScreenVariant;
  startDisabled?: boolean;
  historyCreatePhase?: "idle" | "creating" | "ready" | "error";
  historyCreateError?: string | null;
  scannerInitStatus?: "pending" | "ready" | "error";
  preScanError?: string | null;
};

export const PreScanScreen = ({
  onBack,
  onStartScanning,
  onSkipOrRescan,
  onUploadFilesInstead,
  uploadDisabled = false,
  variant = "default",
  startDisabled = false,
  historyCreatePhase = "ready",
  historyCreateError = null,
  scannerInitStatus = "ready",
  preScanError = null,
}: PreScanScreenProps) => {
  const { _ } = useLingui();

  const historyReady = historyCreatePhase === "ready" && !historyCreateError;

  const canStart =
    historyReady && scannerInitStatus === "ready" && !startDisabled;

  const canUpload = historyReady && !uploadDisabled;

  const isPostCompileReturn = variant === "postCompileReturn";
  const handleNext = isPostCompileReturn
    ? onSkipOrRescan ?? onStartScanning
    : onStartScanning;

  return (
    <div className="scanner-pre-scan">
      <div className="scanner-pre-scan__content">
        <div className="scanner-pre-scan__intro">
          <h2 className="scanner-pre-scan__title">
            <Trans>Get ready to scan your rent history</Trans>
          </h2>
          <p className="scanner-pre-scan__body">
            <Trans>
              You&apos;ll take a picture of each individual page of your rent
              history document.
            </Trans>
          </p>
          <p className="scanner-pre-scan__body">
            <Trans>Not sure what a rent history document looks like?</Trans>
          </p>
        </div>

        <section
          className="scanner-tips-card"
          aria-labelledby="scanner-tips-heading"
        >
          <div className="scanner-tips-card__header">
            <h2 id="scanner-tips-heading" className="scanner-tips-card__title">
              <Trans>Tips for a successful scan</Trans>
            </h2>
          </div>
          {SCAN_TIPS.map((tip, index) => (
            <div key={index} className="scanner-tips-card__item">
              <StepNumberBadge stepNumber={index + 1} />
              <p className="scanner-tips-card__text">{_(tip)}</p>
            </div>
          ))}
        </section>
      </div>

      {historyCreatePhase === "creating" && (
        <p className="scanner-pre-scan__status">
          <Trans>Preparing your rent history record…</Trans>
        </p>
      )}
      {scannerInitStatus === "pending" && (
        <p className="scanner-pre-scan__status">
          <Trans>Loading scanner…</Trans>
        </p>
      )}
      {historyCreatePhase === "error" && historyCreateError && (
        <p className="scanner-pre-scan__error" role="alert">
          {historyCreateError}
        </p>
      )}
      {preScanError && (
        <p className="scanner-pre-scan__error" role="alert">
          {preScanError}
        </p>
      )}

      <div className="scanner-pre-scan__footer">
        {onUploadFilesInstead && (
          <LinkStyledButton
            type="button"
            className="scanner-pre-scan__upload-link"
            onClick={onUploadFilesInstead}
            disabled={!canUpload}
            data-testid="pre-scan-upload-files"
          >
            <Trans>Upload files instead</Trans>
          </LinkStyledButton>
        )}
        <FlowNav
          onBack={onBack}
          onNext={handleNext}
          backDisabled={historyCreatePhase === "creating"}
          nextDisabled={!canStart}
          nextLabel={
            isPostCompileReturn
              ? _(msg`Skip or Re-scan`)
              : _(msg`Start scanning`)
          }
        />
      </div>
    </div>
  );
};
