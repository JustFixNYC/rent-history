import { getDocument } from "pdfjs-dist";

import "./pdfJsWorker";

export const MAX_SCAN_SOURCE_FILE_BYTES = 15 * 1024 * 1024;
export const MAX_SCAN_PDF_SOURCE_FILE_BYTES = 40 * 1024 * 1024;
export const MAX_PDF_PAGES_PER_FILE = 10;
export const JPEG_ENCODE_QUALITY = 0.85;
export const PDF_RENDER_SCALE = 2.0;

const ACCEPTED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const HEIC_MIME_TYPES = new Set(["image/heic", "image/heif"]);
const PDF_MIME_TYPE = "application/pdf";

export class ToJpegPagesError extends Error {
  readonly userMessage: string;

  constructor(userMessage: string) {
    super(userMessage);
    this.name = "ToJpegPagesError";
    this.userMessage = userMessage;
  }
}

function isHeicFile(file: File): boolean {
  const mime = file.type.toLowerCase();
  if (HEIC_MIME_TYPES.has(mime)) {
    return true;
  }
  const lowerName = file.name.toLowerCase();
  return lowerName.endsWith(".heic") || lowerName.endsWith(".heif");
}

function isPdfFile(file: File): boolean {
  if (file.type === PDF_MIME_TYPE) {
    return true;
  }
  return file.name.toLowerCase().endsWith(".pdf");
}

function isAcceptedImageFile(file: File): boolean {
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

function assertFileCanBeConverted(file: File): void {
  if (isHeicFile(file)) {
    throw new ToJpegPagesError(
      "HEIC photos cannot be converted in the browser. Save as JPEG or PNG, or use Start scanning instead."
    );
  }

  const maxBytes = isPdfFile(file)
    ? MAX_SCAN_PDF_SOURCE_FILE_BYTES
    : MAX_SCAN_SOURCE_FILE_BYTES;
  if (file.size > maxBytes) {
    throw new ToJpegPagesError(
      isPdfFile(file)
        ? "Each PDF must be 40 MB or smaller. Choose a smaller file or use Start scanning."
        : "Each file must be 15 MB or smaller. Choose a smaller file or use Start scanning."
    );
  }

  if (!isPdfFile(file) && !isAcceptedImageFile(file)) {
    throw new ToJpegPagesError(
      "This file type is not supported. Use JPEG, PNG, WebP, GIF, or PDF, or use Start scanning."
    );
  }
}

async function canvasToJpegBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(
            new ToJpegPagesError(
              "We could not read this file. Try a different file or use Start scanning."
            )
          );
          return;
        }
        resolve(blob);
      },
      "image/jpeg",
      JPEG_ENCODE_QUALITY
    );
  });
}

async function imageToJpegPages(file: File): Promise<Blob[]> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ToJpegPagesError(
      "We could not read this file. Try a different file or use Start scanning."
    );
  }

  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new ToJpegPagesError(
        "We could not read this file. Try a different file or use Start scanning."
      );
    }
    context.drawImage(bitmap, 0, 0);
    return [await canvasToJpegBlob(canvas)];
  } finally {
    bitmap.close();
  }
}

async function pdfToJpegPages(file: File): Promise<Blob[]> {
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

  const blobs: Blob[] = [];
  for (let pageNumber = 1; pageNumber <= numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: PDF_RENDER_SCALE });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new ToJpegPagesError(
        "We could not read this file. Try a different file or use Start scanning."
      );
    }
    await page.render({ canvasContext: context, viewport }).promise;
    blobs.push(await canvasToJpegBlob(canvas));
  }

  return blobs;
}

export async function toJpegPages(file: File): Promise<Blob[]> {
  assertFileCanBeConverted(file);

  if (isPdfFile(file)) {
    return pdfToJpegPages(file);
  }

  return imageToJpegPages(file);
}
