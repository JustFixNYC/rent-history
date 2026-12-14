import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const mockUploadScan = vi.fn();
const mockToJpegPages = vi.fn();
const mockGetRhScanKeyPrefix = vi.fn();

vi.mock("../../../../api/account/scanPresign", () => ({
  uploadScan: (...args: unknown[]) => mockUploadScan(...args),
}));

vi.mock("../../../../utils/scanUpload/toJpegPages", () => ({
  toJpegPages: (...args: unknown[]) => mockToJpegPages(...args),
}));

vi.mock("../../../../utils/rhScanKeyPrefix", () => ({
  getRhScanKeyPrefix: (...args: unknown[]) => mockGetRhScanKeyPrefix(...args),
}));

import { useFileUpload } from "./useFileUpload";

describe("useFileUpload", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("uploads JPEG blobs sequentially with .jpg keys and retries", async () => {
    mockGetRhScanKeyPrefix.mockReturnValue("42/hist-1");
    const jpegA = new Blob(["a"], { type: "image/jpeg" });
    const jpegB = new Blob(["b"], { type: "image/jpeg" });
    mockToJpegPages
      .mockResolvedValueOnce([jpegA])
      .mockResolvedValueOnce([jpegB]);
    mockUploadScan.mockResolvedValue(undefined);
    vi.stubGlobal("crypto", {
      randomUUID: vi
        .fn()
        .mockReturnValueOnce("uuid-1")
        .mockReturnValueOnce("uuid-2"),
    });

    const onFinalize = vi.fn();
    const fileA = new File(["a"], "a.png", { type: "image/png" });
    const fileB = new File(["b"], "b.png", { type: "image/png" });

    const { result } = renderHook(() =>
      useFileUpload({ historyId: "hist-1", onFinalize })
    );

    await act(async () => {
      await result.current.uploadFiles([
        { file: fileA, pageCount: 1 },
        { file: fileB, pageCount: 1 },
      ]);
    });

    expect(mockToJpegPages).toHaveBeenNthCalledWith(1, fileA);
    expect(mockToJpegPages).toHaveBeenNthCalledWith(2, fileB);
    expect(mockUploadScan).toHaveBeenNthCalledWith(
      1,
      "42/hist-1/uuid-1.jpg",
      jpegA,
      {
        retries: 1,
      }
    );
    expect(mockUploadScan).toHaveBeenNthCalledWith(
      2,
      "42/hist-1/uuid-2.jpg",
      jpegB,
      {
        retries: 1,
      }
    );
    expect(onFinalize).toHaveBeenCalledWith({
      successCount: 2,
      failedUploadCount: 0,
    });
  });

  it("tracks failed uploads and still finalizes on partial success", async () => {
    mockGetRhScanKeyPrefix.mockReturnValue("7/hist-2");
    const jpeg = new Blob(["x"], { type: "image/jpeg" });
    mockToJpegPages.mockResolvedValue([jpeg, jpeg]);
    mockUploadScan
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("network"));
    vi.stubGlobal("crypto", {
      randomUUID: vi.fn().mockReturnValue("page-uuid"),
    });

    const onFinalize = vi.fn();
    const { result } = renderHook(() =>
      useFileUpload({ historyId: "hist-2", onFinalize })
    );

    await act(async () => {
      await result.current.uploadFiles([
        {
          file: new File(["pdf"], "doc.pdf", { type: "application/pdf" }),
          pageCount: 2,
        },
      ]);
    });

    await waitFor(() => {
      expect(onFinalize).toHaveBeenCalledWith({
        successCount: 1,
        failedUploadCount: 1,
      });
    });
  });

  it("counts conversion failure against the file page count", async () => {
    mockGetRhScanKeyPrefix.mockReturnValue("1/hist-3");
    mockToJpegPages.mockRejectedValue(new Error("decode failed"));

    const onFinalize = vi.fn();
    const { result } = renderHook(() =>
      useFileUpload({ historyId: "hist-3", onFinalize })
    );

    await act(async () => {
      await result.current.uploadFiles([
        {
          file: new File(["x"], "bad.png", { type: "image/png" }),
          pageCount: 3,
        },
      ]);
    });

    expect(mockUploadScan).not.toHaveBeenCalled();
    expect(onFinalize).toHaveBeenCalledWith({
      successCount: 0,
      failedUploadCount: 3,
    });
  });
});
