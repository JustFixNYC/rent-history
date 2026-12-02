import { Trans } from "@lingui/react/macro";

import type { RhSampleScenarioDetail } from "../../../api/account";

import { formatMoney } from "./sampleDataFormatting";

import "./SampleScenarioMetaPanel.scss";

type SampleScenarioMetaPanelProps = {
  defaults: RhSampleScenarioDetail["defaults"];
  meta: RhSampleScenarioDetail["meta"];
};

export const SampleScenarioMetaPanel = ({
  defaults,
  meta,
}: SampleScenarioMetaPanelProps) => (
  <dl className="sample-scenario-meta-panel">
    <div className="sample-scenario-meta-panel__row">
      <dt>
        <Trans>Address</Trans>
      </dt>
      <dd>
        {defaults.address}, Apt {defaults.apartment}
      </dd>
    </div>
    <div className="sample-scenario-meta-panel__row">
      <dt>
        <Trans>Current rent</Trans>
      </dt>
      <dd>{formatMoney(meta.current_rent)}</dd>
    </div>
    <div className="sample-scenario-meta-panel__row">
      <dt>
        <Trans>Lives in apartment</Trans>
      </dt>
      <dd>{meta.lives_in_apt ? "Yes" : "No"}</dd>
    </div>
    {meta.present_year != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>
          <Trans>Present year</Trans>
        </dt>
        <dd>{meta.present_year}</dd>
      </div>
    ) : null}
    {meta.is_421a_rh != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>
          <Trans>421-a on rent history</Trans>
        </dt>
        <dd>{meta.is_421a_rh ? "Yes" : "No"}</dd>
      </div>
    ) : null}
    {meta.is_j51_rh != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>
          <Trans>J-51 on rent history</Trans>
        </dt>
        <dd>{meta.is_j51_rh ? "Yes" : "No"}</dd>
      </div>
    ) : null}
  </dl>
);