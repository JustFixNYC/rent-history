import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nProvider } from "@lingui/react";
import { i18n } from "@lingui/core";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PreScanScreen } from "./PreScanScreen";

const renderPreScan = (
  props: Partial<React.ComponentProps<typeof PreScanScreen>> = {}
) => {
  i18n.load("en", {});
  i18n.activate("en");

  return render(
    <I18nProvider i18n={i18n}>
      <PreScanScreen onBack={vi.fn()} onStartScanning={vi.fn()} {...props} />
    </I18nProvider>
  );
};

describe("PreScanScreen", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows Start scanning in default variant", () => {
    renderPreScan();
    expect(
      screen.getByRole("button", { name: "Start scanning" })
    ).toBeInTheDocument();
  });

  it("shows Skip or Re-scan in postCompileReturn variant", () => {
    const onSkipOrRescan = vi.fn();
    renderPreScan({
      variant: "postCompileReturn",
      onSkipOrRescan,
    });

    fireEvent.click(screen.getByRole("button", { name: "Skip or Re-scan" }));
    expect(onSkipOrRescan).toHaveBeenCalledTimes(1);
  });

  it("shows Upload files instead when onUploadFilesInstead is provided", () => {
    const onUploadFilesInstead = vi.fn();
    renderPreScan({ onUploadFilesInstead });

    const uploadButton = screen.getByRole("button", {
      name: "Upload files instead",
    });
    fireEvent.click(uploadButton);
    expect(onUploadFilesInstead).toHaveBeenCalledTimes(1);
  });

  it("enables upload when history is ready even if scanner init is pending", () => {
    renderPreScan({
      onUploadFilesInstead: vi.fn(),
      historyCreatePhase: "ready",
      scannerInitStatus: "pending",
      startDisabled: true,
    });

    expect(
      screen.getByRole("button", { name: "Upload files instead" })
    ).not.toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Start scanning" })
    ).toBeDisabled();
  });

  it("shows Skip or Re-scan and upload in postCompileReturn variant", () => {
    renderPreScan({
      variant: "postCompileReturn",
      onSkipOrRescan: vi.fn(),
      onUploadFilesInstead: vi.fn(),
    });

    expect(
      screen.getByRole("button", { name: "Skip or Re-scan" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Upload files instead" })
    ).toBeInTheDocument();
  });
});
