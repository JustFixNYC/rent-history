import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { Icon, LinkStyledButton } from "@justfixnyc/component-library";
import { useCallback, useMemo, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";

import { FlowNav } from "../../FlowNav";

import {
  type FileUploadItem,
  type FileUploadFinalizeResult,
  useFileUpload,
} from "./hooks/useFileUpload";

import "./FileUploadScreen.scss";

import {
  MAX_SCAN_PAGE_SLOTS,
  getScanUploadFileTypeLabel,
  summarizeScanUploadSelection,
  validateScanUploadFileForSelection,
} from "../../../utils/scanUpload/fileSelection";

const DROPZONE_ACCEPT = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "application/pdf": [".pdf"],
};

export type SelectedUploadFile = {
  id: string;
  file: File;
  pageCount: number;
  typeLabel: string;
};

export type FileUploadScreenProps = {
  historyId: string;
  onBack: () => void;
  onFinalize: (result: FileUploadFinalizeResult) => void | Promise<void>;
};

export const FileUploadScreen = ({
  historyId,
  onBack,
  onFinalize,
}: FileUploadScreenProps) => {
  const { _ } = useLingui();
  const [selectedFiles, setSelectedFiles] = useState<SelectedUploadFile[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isValidatingDrop, setIsValidatingDrop] = useState(false);

  const { uploadFiles, isUploading, pagesUploaded, pagesTotal } = useFileUpload(
    { historyId, onFinalize }
  );

  const selectionSummary = useMemo(
    () => summarizeScanUploadSelection(selectedFiles),
    [selectedFiles]
  );

  const remainingSlots = MAX_SCAN_PAGE_SLOTS - selectionSummary.pageCount;
  const dropzoneDisabled =
    isUploading || isValidatingDrop || remainingSlots <= 0;

  const handleRemoveFile = useCallback((id: string) => {
    setSelectedFiles((prev) => prev.filter((entry) => entry.id !== id));
    setValidationErrors([]);
  }, []);

  const addFilesFromDrop = useCallback(
    async (incoming: File[]) => {
      if (incoming.length === 0) {
        return;
      }

      setIsValidatingDrop(true);
      setValidationErrors([]);

      const errors: string[] = [];
      const accepted: SelectedUploadFile[] = [];
      let runningSummary = summarizeScanUploadSelection(selectedFiles);

      for (const file of incoming) {
        const result = await validateScanUploadFileForSelection(
          file,
          runningSummary
        );
        if (!result.ok) {
          errors.push(result.message);
          continue;
        }

        const entry: SelectedUploadFile = {
          id: crypto.randomUUID(),
          file,
          pageCount: result.pageCount,
          typeLabel: getScanUploadFileTypeLabel(file),
        };
        accepted.push(entry);
        runningSummary = {
          pageCount: runningSummary.pageCount + result.pageCount,
          totalBytes: runningSummary.totalBytes + file.size,
        };
      }

      if (accepted.length > 0) {
        setSelectedFiles((prev) => [...prev, ...accepted]);
      }
      if (errors.length > 0) {
        setValidationErrors(errors);
      }

      setIsValidatingDrop(false);
    },
    [selectedFiles]
  );

  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      const rejectionMessages = fileRejections.map((rejection) => {
        const code = rejection.errors[0]?.code;
        if (code === "file-invalid-type") {
          return _(
            msg`This file type is not supported. Use JPEG, PNG, WebP, GIF, or PDF, or use Start scanning.`
          );
        }
        return rejection.errors[0]?.message ?? rejection.file.name;
      });

      void (async () => {
        await addFilesFromDrop(acceptedFiles);
        if (rejectionMessages.length > 0) {
          setValidationErrors((prev) => [...prev, ...rejectionMessages]);
        }
      })();
    },
    [_, addFilesFromDrop]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: DROPZONE_ACCEPT,
    multiple: true,
    disabled: dropzoneDisabled,
    noKeyboard: dropzoneDisabled,
  });

  const handleContinue = useCallback(() => {
    const items: FileUploadItem[] = selectedFiles.map((entry) => ({
      file: entry.file,
      pageCount: entry.pageCount,
    }));
    void uploadFiles(items);
  }, [selectedFiles, uploadFiles]);

  const handleBack = useCallback(() => {
    if (!isUploading) {
      onBack();
    }
  }, [isUploading, onBack]);

  return (
    <div className="scanner-file-upload">
      <div className="scanner-file-upload__content">
        <h2 className="scanner-file-upload__title">
          <Trans>Upload your rent history</Trans>
        </h2>
        <p className="scanner-file-upload__body">
          <Trans>
            Add photos or PDFs of each page of your rent history document. We
            convert them to JPEG before uploading.
          </Trans>
        </p>
        <p className="scanner-file-upload__slots">
          <Trans>
            {selectionSummary.pageCount} of {MAX_SCAN_PAGE_SLOTS} pages selected
          </Trans>
        </p>

        <div
          {...getRootProps({
            className: [
              "scanner-file-upload__dropzone",
              isDragActive ? "scanner-file-upload__dropzone--active" : "",
              dropzoneDisabled ? "scanner-file-upload__dropzone--disabled" : "",
            ]
              .filter(Boolean)
              .join(" "),
            "data-testid": "file-upload-dropzone",
          })}
        >
          <input {...getInputProps()} data-testid="file-upload-input" />
          <p className="scanner-file-upload__dropzone-text">
            {isValidatingDrop ? (
              <Trans>Checking files…</Trans>
            ) : (
              <Trans>Drag files here, or tap to browse</Trans>
            )}
          </p>
          <p className="scanner-file-upload__dropzone-hint">
            <Trans>
              JPEG, PNG, WebP, or GIF up to 15 MB each; PDF up to 40 MB
            </Trans>
          </p>
        </div>

        {selectedFiles.length > 0 && (
          <ul
            className="scanner-file-upload__file-list"
            aria-label={_(msg`Selected files`)}
          >
            {selectedFiles.map((entry) => (
              <li key={entry.id} className="scanner-file-upload__file-item">
                <div className="scanner-file-upload__file-meta">
                  <p className="scanner-file-upload__file-name">
                    {entry.file.name}
                  </p>
                  <p className="scanner-file-upload__file-type">
                    {entry.typeLabel}
                    {entry.pageCount > 1 ? ` · ${entry.pageCount} pages` : ""}
                  </p>
                </div>
                <LinkStyledButton
                  type="button"
                  onClick={() => handleRemoveFile(entry.id)}
                  disabled={isUploading}
                  aria-label={_(msg`Remove ${entry.file.name}`)}
                >
                  <Trans>Remove</Trans>
                </LinkStyledButton>
              </li>
            ))}
          </ul>
        )}

        {validationErrors.length > 0 && (
          <ul className="scanner-file-upload__errors">
            {validationErrors.map((message, index) => (
              <li
                key={`${index}-${message}`}
                className="scanner-file-upload__error"
                role="alert"
              >
                {message}
              </li>
            ))}
          </ul>
        )}

        {isUploading && (
          <p
            className="scanner-file-upload__status"
            role="status"
            aria-live="polite"
          >
            <Icon icon="spinner" aria-hidden="true" />
            <Trans>
              Uploading your rent history… ({pagesUploaded} of {pagesTotal})
            </Trans>
          </p>
        )}
      </div>

      <FlowNav
        onBack={handleBack}
        onNext={handleContinue}
        backDisabled={isUploading || isValidatingDrop}
        nextDisabled={
          isUploading || isValidatingDrop || selectedFiles.length === 0
        }
        isNextLoading={isUploading}
        nextLabel={_(msg`Continue`)}
      />
    </div>
  );
};
