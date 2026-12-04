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
      <dt>Address</dt>
      <dd>
        {defaults.address}, Apt {defaults.apartment}
      </dd>
    </div>
    <div className="sample-scenario-meta-panel__row">
      <dt>Current rent</dt>
      <dd>{formatMoney(meta.current_rent)}</dd>
    </div>
    <div className="sample-scenario-meta-panel__row">
      <dt>Lives in apartment</dt>
      <dd>{meta.lives_in_apt ? "Yes" : "No"}</dd>
    </div>
    {meta.present_year != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>Present year</dt>
        <dd>{meta.present_year}</dd>
      </div>
    ) : null}
    {meta.is_421a_rh != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>421-a on rent history</dt>
        <dd>{meta.is_421a_rh ? "Yes" : "No"}</dd>
      </div>
    ) : null}
    {meta.is_j51_rh != null ? (
      <div className="sample-scenario-meta-panel__row">
        <dt>J-51 on rent history</dt>
        <dd>{meta.is_j51_rh ? "Yes" : "No"}</dd>
      </div>
    ) : null}
  </dl>
);
