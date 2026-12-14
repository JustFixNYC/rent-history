import { getDocument } from "pdfjs-dist";

import "./pdfJsWorker";
import {
  MAX_PDF_PAGES_PER_FILE,
  MAX_SCAN_PDF_SOURCE_FILE_BYTES,
  MAX_SCAN_SOURCE_FILE_BYTES,
  ToJpegPagesError,
} from "./toJpegPages";

export const MAX_SCAN_TOTAL_SOURCE_BYTES = 40 * 1024 * 1024;
export const MAX_SCAN_PAGE_SLOTS = 10;

const ACCEPTED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const HEIC_MIME_TYPES = new Set(["image/heic", "image/heif"]);
const PDF_MIME_TYPE = "application/pdf";

export function isHeicFile(file: File): boolean {
  const mime = file.type.toLowerCase();
  if (HEIC_MIME_TYPES.has(mime)) {
    return true;
  }
  const lowerName = file.name.toLowerCase();
  return lowerName.endsWith(".heic") || lowerName.endsWith(".heif");
}

export function isPdfFile(file: File): boolean {
  if (file.type === PDF_MIME_TYPE) {
    return true;
  }
  return file.name.toLowerCase().endsWith(".pdf");
}

export function isAcceptedScanUploadFile(file: File): boolean {
  if (isPdfFile(file)) {
    return true;
  }
  if (ACCEPTED_IMAGE_TYPES.has(file.type)) {
    return true;
  }
  const ext = file.name.toLowerCase().split(".").pop();
  return (
    ext === "jpg" ||
    ext === "jpeg" ||
    ext === "png" ||
    ext === "webp" ||
    ext === "gif"
  );
}

export function getScanUploadFileTypeLabel(file: File): string {
  if (isPdfFile(file)) {
    return "PDF";
  }
  const mime = file.type.toLowerCase();
  if (mime === "image/jpeg" || file.name.toLowerCase().endsWith(".jpg")) {
    return "JPEG";
  }
  if (mime === "image/png") {
    return "PNG";
  }
  if (mime === "image/webp") {
    return "WebP";
  }
  if (mime === "image/gif") {
    return "GIF";
  }
  return file.type || "File";
}

export async function getScanUploadFilePageCount(file: File): Promise<number> {
  if (!isPdfFile(file)) {
    return 1;
  }

  let data: ArrayBuffer;
  try {
    data = await file.arrayBuffer();
  } catch {
    throw new ToJpegPagesError(
      "We could not read this file. Try a different file or use Start scanning."
    );
  }

  let pdf: Awaited<ReturnType<typeof getDocument>["promise"]>;
  try {
    pdf = await getDocument({ data }).promise;
  } catch {
    throw new ToJpegPagesError(
      "We could not read this file. Try a different file or use Start scanning."
    );
  }

  const { numPages } = pdf;
  if (numPages === 0) {
    throw new ToJpegPagesError("This PDF has no pages. Choose another file.");
  }
  if (numPages > MAX_PDF_PAGES_PER_FILE) {
    throw new ToJpegPagesError(
      "PDFs can have at most 10 pages. Split the file or use Start scanning."
    );
  }

  return numPages;
}

export type ScanUploadSelectionSummary = {
  pageCount: number;
  totalBytes: number;
};

export function summarizeScanUploadSelection(
  files: readonly { pageCount: number; file: File }[]
): ScanUploadSelectionSummary {
  return files.reduce(
    (acc, entry) => ({
      pageCount: acc.pageCount + entry.pageCount,
      totalBytes: acc.totalBytes + entry.file.size,
    }),
    { pageCount: 0, totalBytes: 0 }
  );
}

export type ValidateScanUploadFileResult =
  | { ok: true; pageCount: number }
  | { ok: false; message: string };

export async function validateScanUploadFileForSelection(
  file: File,
  current: ScanUploadSelectionSummary
): Promise<ValidateScanUploadFileResult> {
  if (isHeicFile(file)) {
    return {
      ok: false,
      message:
        "HEIC photos cannot be converted in the browser. Save as JPEG or PNG, or use Start scanning instead.",
    };
  }

  const maxFileBytes = isPdfFile(file)
    ? MAX_SCAN_PDF_SOURCE_FILE_BYTES
    : MAX_SCAN_SOURCE_FILE_BYTES;
  if (file.size > maxFileBytes) {
    return {
      ok: false,
      message: isPdfFile(file)
        ? "Each PDF must be 40 MB or smaller. Choose a smaller file or use Start scanning."
        : "Each file must be 15 MB or smaller. Choose a smaller file or use Start scanning.",
    };
  }

  if (!isAcceptedScanUploadFile(file)) {
    return {
      ok: false,
      message:
        "This file type is not supported. Use JPEG, PNG, WebP, GIF, or PDF, or use Start scanning.",
    };
  }

  if (current.totalBytes + file.size > MAX_SCAN_TOTAL_SOURCE_BYTES) {
    return {
      ok: false,
      message:
        "Total upload size cannot exceed 40 MB. Remove a file or use Start scanning.",
    };
  }

  let pageCount: number;
  try {
    pageCount = await getScanUploadFilePageCount(file);
  } catch (error) {
    const message =
      error instanceof ToJpegPagesError
        ? error.userMessage
        : "We could not read this file. Try a different file or use Start scanning.";
    return { ok: false, message };
  }

  if (current.pageCount + pageCount > MAX_SCAN_PAGE_SLOTS) {
    return {
      ok: false,
      message: `You can upload at most ${MAX_SCAN_PAGE_SLOTS} pages. Remove a file or choose a smaller PDF.`,
    };
  }

  return { ok: true, pageCount };
}
