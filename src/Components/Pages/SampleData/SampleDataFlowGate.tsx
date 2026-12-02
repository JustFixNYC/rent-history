import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { isSampleDataFlowEnabled } from "../../../config/sampleDataFlow";

type SampleDataFlowGateProps = {
  children: React.ReactNode;
};

/**
 * Renders children only when the sample-data dev flow flag is on.
 * Otherwise shows a generic not-found surface (no redirect that reveals the feature).
 */
export const SampleDataFlowGate = ({ children }: SampleDataFlowGateProps) => {
  const { _ } = useLingui();

  if (!isSampleDataFlowEnabled()) {
    return (
      <section className="sample-data-unavailable">
        <h1>{_(msg`Page not found`)}</h1>
        <p>
          <Trans>The page you requested is not available.</Trans>
        </p>
      </section>
    );
  }

  return <>{children}</>;
};
