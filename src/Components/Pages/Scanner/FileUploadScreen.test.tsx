import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { I18nProvider } from "@lingui/react";
import { i18n } from "@lingui/core";
import { describe, expect, it, vi, beforeEach } from "vitest";

const mockUploadFiles = vi.fn();
const mockValidateScanUploadFileForSelection = vi.fn();

vi.mock("./hooks/useFileUpload", () => ({
  useFileUpload: () => ({
    uploadFiles: mockUploadFiles,
    isUploading: false,
    pagesUploaded: 0,
    pagesTotal: 0,
    successCount: 0,
    failedUploadCount: 0,
  }),
}));

vi.mock("../../../utils/scanUpload/fileSelection", async (importOriginal) => {
  const actual = await importOriginal<
    typeof import("../../../utils/scanUpload/fileSelection")
  >();
  return {
    ...actual,
    validateScanUploadFileForSelection: (...args: unknown[]) =>
      mockValidateScanUploadFileForSelection(...args),
  };
});

import { FileUploadScreen } from "./FileUploadScreen";
import { MAX_SCAN_PAGE_SLOTS } from "../../../utils/scanUpload/fileSelection";

function selectFiles(files: File[]) {
  const input = screen.getByTestId("file-upload-input");
  Object.defineProperty(input, "files", {
    configurable: true,
    value: files,
  });
  fireEvent.change(input);
}

const renderFileUpload = () => {
  i18n.load("en", {});
  i18n.activate("en");

  return render(
    <I18nProvider i18n={i18n}>
      <FileUploadScreen
        historyId="hist-test"
        onBack={vi.fn()}
        onFinalize={vi.fn()}
      />
    </I18nProvider>
  );
};

describe("FileUploadScreen", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.stubGlobal("crypto", {
      randomUUID: vi.fn().mockReturnValue("local-id"),
    });
  });

  it("shows page slot summary and does not upload on Back", () => {
    const onBack = vi.fn();
    i18n.load("en", {});
    i18n.activate("en");

    render(
      <I18nProvider i18n={i18n}>
        <FileUploadScreen
          historyId="hist-test"
          onBack={onBack}
          onFinalize={vi.fn()}
        />
      </I18nProvider>
    );

    expect(
      screen.getByText(`0 of ${MAX_SCAN_PAGE_SLOTS} pages selected`)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(mockUploadFiles).not.toHaveBeenCalled();
  });

  it("adds accepted files on drop and shows validation errors", async () => {
    mockValidateScanUploadFileForSelection
      .mockResolvedValueOnce({ ok: true, pageCount: 1 })
      .mockResolvedValueOnce({
        ok: false,
        message: "Each file must be 15 MB or smaller.",
      });

    renderFileUpload();

    const png = new File(["img"], "page.png", { type: "image/png" });
    const big = new File(["big"], "big.png", { type: "image/png" });

    selectFiles([png, big]);

    await waitFor(() => {
      expect(screen.getByText("page.png")).toBeInTheDocument();
    });
    expect(screen.getByText("PNG")).toBeInTheDocument();
    expect(
      screen.getByText("Each file must be 15 MB or smaller.")
    ).toBeInTheDocument();
  });

  it("removes a selected file before Continue", async () => {
    mockValidateScanUploadFileForSelection.mockResolvedValue({
      ok: true,
      pageCount: 1,
    });

    renderFileUpload();

    const file = new File(["img"], "remove-me.jpg", { type: "image/jpeg" });
    selectFiles([file]);

    await waitFor(() => {
      expect(screen.getByText("remove-me.jpg")).toBeInTheDocument();
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Remove remove-me\.jpg/ })
    );

    await waitFor(() => {
      expect(screen.queryByText("remove-me.jpg")).not.toBeInTheDocument();
    });
  });

  it("calls uploadFiles when Continue is clicked with selections", async () => {
    mockValidateScanUploadFileForSelection.mockResolvedValue({
      ok: true,
      pageCount: 2,
    });

    renderFileUpload();

    const pdf = new File(["pdf"], "history.pdf", { type: "application/pdf" });
    selectFiles([pdf]);

    await waitFor(() => {
      expect(screen.getByText("history.pdf")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    await waitFor(() => {
      expect(mockUploadFiles).toHaveBeenCalledWith([
        { file: pdf, pageCount: 2 },
      ]);
    });
  });
});
