import { isAccountApiError } from "../../../api/account";
import { analyzePath } from "../../../routes/analyzeRoutes";

/** Destination analyze step when report-content cannot be loaded, or null to stay on report. */
export const reportContentRedirectStep = (
  locale: string,
  error: unknown
): string | null => {
  if (!isAccountApiError(error)) {
    return null;
  }

  if (error.errorCode === "findings_not_initialized") {
    return analyzePath(locale, "findings-overview");
  }

  if (error.errorCode === "validation_error") {
    const message = error.message.toLowerCase();
    if (message.includes("combine pages")) {
      return analyzePath(locale, "scanner");
    }
    if (message.includes("complete findings review")) {
      return analyzePath(locale, "findings-review");
    }
    return analyzePath(locale, "findings-overview");
  }

  return null;
};
