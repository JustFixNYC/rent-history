import { useEffect, useRef, useState } from "react";
import { useLingui } from "@lingui/react";
import { msg } from "@lingui/core/macro";

import { isAccountApiError, useCreateRhHistory } from "../../../api/account";
import {
  getRhAuthSession,
  getRhHistoryId,
  setRhHistoryId,
} from "../../../session/rhSessionStorage";

export type EnsureHistoryPhase = "idle" | "creating" | "ready" | "error";

export type UseEnsureHistoryIdResult = {
  historyId: string | null;
  phase: EnsureHistoryPhase;
  errorMessage: string | null;
};

/**
 * Ensures a flow history id exists (same bootstrap pattern as scanner create).
 */
export function useEnsureHistoryId(): UseEnsureHistoryIdResult {
  const { _ } = useLingui();
  const [historyId, setHistoryIdState] = useState<string | null>(() =>
    getRhHistoryId()
  );
  const [phase, setPhase] = useState<EnsureHistoryPhase>(() =>
    getRhHistoryId() ? "ready" : "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const ensurePromiseRef = useRef<Promise<void> | null>(null);
  const createRhHistoryMutation = useCreateRhHistory();

  useEffect(() => {
    if (historyId) return;

    const otpSession = getRhAuthSession();
    if (!otpSession) {
      setPhase("error");
      setErrorMessage(
        _(
          msg`Your session is missing login data. Go back to login and try again.`
        )
      );
      return;
    }

    if (ensurePromiseRef.current) return;

    let cancelled = false;
    setPhase("creating");
    setErrorMessage(null);

    const ensureHistory = async () => {
      try {
        const history = await createRhHistoryMutation.mutateAsync(
          otpSession.accessToken
        );
        // Commit success even if StrictMode remounted (mirrors useScannerHistoryCreate).
        setRhHistoryId(history.id);
        setHistoryIdState(history.id);
        setPhase("ready");
      } catch (error) {
        if (cancelled) return;
        setPhase("error");
        setErrorMessage(
          isAccountApiError(error)
            ? error.message
            : _(
                msg`Unable to create your rent history record. Please try again.`
              )
        );
      }
    };

    ensurePromiseRef.current = ensureHistory().finally(() => {
      ensurePromiseRef.current = null;
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historyId]);

  return { historyId, phase, errorMessage };
}
