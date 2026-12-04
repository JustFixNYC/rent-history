import { useCallback, useState } from "react";

import { uploadScan } from "../../../../api/account/scanPresign";
import { getRhScanKeyPrefix } from "../../../../utils/rhScanKeyPrefix";
import { toJpegPages } from "../../../../utils/scanUpload/toJpegPages";

export type FileUploadItem = {
  file: File;
  pageCount: number;
};

export type FileUploadFinalizeResult = {
  successCount: number;
  failedUploadCount: number;
};

export type UseFileUploadParams = {
  historyId: string;
  onFinalize: (result: FileUploadFinalizeResult) => void | Promise<void>;
};

export type UseFileUploadReturn = {
  uploadFiles: (items: FileUploadItem[]) => Promise<void>;
  isUploading: boolean;
  pagesUploaded: number;
  pagesTotal: number;
  successCount: number;
  failedUploadCount: number;
};

export function useFileUpload({
  historyId,
  onFinalize,
}: UseFileUploadParams): UseFileUploadReturn {
  const [isUploading, setIsUploading] = useState(false);
  const [pagesUploaded, setPagesUploaded] = useState(0);
  const [pagesTotal, setPagesTotal] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const [failedUploadCount, setFailedUploadCount] = useState(0);

  const uploadFiles = useCallback(
    async (items: FileUploadItem[]) => {
      const prefix = getRhScanKeyPrefix(historyId);
      if (!prefix) {
        console.error(
          "Missing OTP session or rent history id for file upload."
        );
        return;
      }

      const totalPages = items.reduce((sum, item) => sum + item.pageCount, 0);
      setIsUploading(true);
      setPagesUploaded(0);
      setPagesTotal(totalPages);
      setSuccessCount(0);
      setFailedUploadCount(0);

      let success = 0;
      let failed = 0;
      let uploadedSoFar = 0;

      for (const item of items) {
        let blobs: Blob[];
        try {
          blobs = await toJpegPages(item.file);
        } catch (error) {
          console.error("File conversion failed:", error);
          failed += item.pageCount;
          uploadedSoFar += item.pageCount;
          setPagesUploaded(uploadedSoFar);
          setFailedUploadCount(failed);
          continue;
        }

        for (const jpegBlob of blobs) {
          const key = `${prefix}/${crypto.randomUUID()}.jpg`;
          try {
            await uploadScan(key, jpegBlob, { retries: 1 });
            success += 1;
          } catch (error) {
            console.error("Scan upload failed after retry:", error);
            failed += 1;
          }
          uploadedSoFar += 1;
          setPagesUploaded(uploadedSoFar);
          setSuccessCount(success);
          setFailedUploadCount(failed);
        }
      }

      setIsUploading(false);
      await onFinalize({ successCount: success, failedUploadCount: failed });
    },
    [historyId, onFinalize]
  );

  return {
    uploadFiles,
    isUploading,
    pagesUploaded,
    pagesTotal,
    successCount,
    failedUploadCount,
  };
}
