import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mockGetDocument = vi.fn();

vi.mock("pdfjs-dist", () => ({
  getDocument: (options: unknown) => mockGetDocument(options),
  GlobalWorkerOptions: { workerSrc: "" },
}));

vi.mock("./pdfJsWorker", () => ({}));

import {
  JPEG_ENCODE_QUALITY,
  MAX_SCAN_PDF_SOURCE_FILE_BYTES,
  MAX_SCAN_SOURCE_FILE_BYTES,
  PDF_RENDER_SCALE,
  ToJpegPagesError,
  toJpegPages,
} from "./toJpegPages";

const undecodableMessage =
  "We could not read this file. Try a different file or use Start scanning.";

function makeFile(contents: BlobPart, name: string, type: string): File {
  return new File([contents], name, { type });
}

function mockImagePipeline(jpegBlob: Blob) {
  const close = vi.fn();
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({
      width: 100,
      height: 50,
      close,
    })
  );

  const toBlob = vi.fn(
    (callback: BlobCallback, mimeType?: string, quality?: number) => {
      expect(mimeType).toBe("image/jpeg");
      expect(quality).toBe(JPEG_ENCODE_QUALITY);
      callback(jpegBlob);
    }
  );

  const drawImage = vi.fn();
  const originalCreateElement = document.createElement.bind(document);
  vi.spyOn(document, "createElement").mockImplementation((tagName) => {
    if (tagName === "canvas") {
      return {
        width: 0,
        height: 0,
        getContext: () => ({ drawImage }),
        toBlob,
      } as unknown as HTMLCanvasElement;
    }
    return originalCreateElement(tagName);
  });

  return { close, drawImage, toBlob };
}

function buildMockPdf(numPages: number, renderSpy = vi.fn()) {
  const getViewport = vi.fn(({ scale }: { scale: number }) => ({
    width: 200 * scale,
    height: 300 * scale,
  }));

  return {
    numPages,
    getPage: vi.fn(async () => ({
      getViewport,
      render: (params: { canvasContext: unknown; viewport: unknown }) => {
        renderSpy(params);
        return { promise: Promise.resolve() };
      },
    })),
    getViewport,
    renderSpy,
  };
}

describe("toJpegPages", () => {
  beforeEach(() => {
    mockGetDocument.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("encodes a PNG to a single JPEG blob at quality 0.85", async () => {
    const jpegBlob = new Blob(["jpeg"], { type: "image/jpeg" });
    mockImagePipeline(jpegBlob);

    const file = makeFile(new Uint8Array([1, 2, 3]), "scan.png", "image/png");
    const result = await toJpegPages(file);

    expect(result).toHaveLength(1);
    expect(result[0]).toBe(jpegBlob);
    expect(createImageBitmap).toHaveBeenCalledWith(file);
  });

  it("yields one JPEG blob per PDF page at render scale 2.0", async () => {
    const renderSpy = vi.fn();
    const pdf = buildMockPdf(3, renderSpy);
    mockGetDocument.mockReturnValue({ promise: Promise.resolve(pdf) });

    const jpegBlob = new Blob(["page"], { type: "image/jpeg" });
    const toBlob = vi.fn(
      (callback: BlobCallback, mimeType?: string, quality?: number) => {
        expect(mimeType).toBe("image/jpeg");
        expect(quality).toBe(JPEG_ENCODE_QUALITY);
        callback(jpegBlob);
      }
    );

    const originalCreateElement = document.createElement.bind(document);
    vi.spyOn(document, "createElement").mockImplementation((tagName) => {
      if (tagName === "canvas") {
        return {
          width: 0,
          height: 0,
          getContext: () => ({}),
          toBlob,
        } as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tagName);
    });

    const file = makeFile(
      new Uint8Array([0x25, 0x50, 0x44, 0x46]),
      "doc.pdf",
      "application/pdf"
    );
    const result = await toJpegPages(file);

    expect(result).toHaveLength(3);
    expect(result.every((blob) => blob === jpegBlob)).toBe(true);
    expect(pdf.getPage).toHaveBeenCalledTimes(3);
    expect(pdf.getViewport).toHaveBeenCalledWith({ scale: PDF_RENDER_SCALE });
    expect(pdf.getViewport).toHaveBeenCalledTimes(3);
    expect(renderSpy).toHaveBeenCalledTimes(3);
  });

  it("rejects HEIC with a user-facing message", async () => {
    const file = makeFile(new Uint8Array(0), "photo.heic", "image/heic");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage:
        "HEIC photos cannot be converted in the browser. Save as JPEG or PNG, or use Start scanning instead.",
    } satisfies Partial<ToJpegPagesError>);
  });

  it("rejects an empty PDF", async () => {
    mockGetDocument.mockReturnValue({
      promise: Promise.resolve(buildMockPdf(0)),
    });
    const file = makeFile(new Uint8Array([1]), "empty.pdf", "application/pdf");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage: "This PDF has no pages. Choose another file.",
    });
  });

  it("rejects undecodable images", async () => {
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn().mockRejectedValue(new Error("decode failed"))
    );
    const file = makeFile(new Uint8Array([1, 2]), "broken.png", "image/png");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage: undecodableMessage,
    });
  });

  it("rejects undecodable PDFs when getDocument fails", async () => {
    mockGetDocument.mockReturnValue({
      promise: Promise.reject(new Error("invalid pdf")),
    });
    const file = makeFile(new Uint8Array([9]), "broken.pdf", "application/pdf");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage: undecodableMessage,
    });
  });

  it("rejects images larger than 15 MB", async () => {
    const createImageBitmapMock = vi.fn();
    vi.stubGlobal("createImageBitmap", createImageBitmapMock);

    const oversized = new Uint8Array(MAX_SCAN_SOURCE_FILE_BYTES + 1);
    const file = makeFile(oversized, "huge.jpg", "image/jpeg");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage:
        "Each file must be 15 MB or smaller. Choose a smaller file or use Start scanning.",
    });
    expect(createImageBitmapMock).not.toHaveBeenCalled();
  });

  it("rejects PDFs larger than 40 MB", async () => {
    const oversized = new Uint8Array(MAX_SCAN_PDF_SOURCE_FILE_BYTES + 1);
    const file = makeFile(oversized, "huge.pdf", "application/pdf");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage:
        "Each PDF must be 40 MB or smaller. Choose a smaller file or use Start scanning.",
    });
    expect(mockGetDocument).not.toHaveBeenCalled();
  });

  it("rejects a PDF with more than 10 pages as a whole", async () => {
    const pdf = buildMockPdf(11);
    mockGetDocument.mockReturnValue({
      promise: Promise.resolve(pdf),
    });
    const file = makeFile(new Uint8Array([1]), "long.pdf", "application/pdf");

    await expect(toJpegPages(file)).rejects.toMatchObject({
      userMessage:
        "PDFs can have at most 10 pages. Split the file or use Start scanning.",
    });
    expect(pdf.getPage).not.toHaveBeenCalled();
  });
});
