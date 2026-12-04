import type { RhSampleScenarioDetail } from "../../../api/account";

import { SampleRowsPreview } from "./SampleRowsPreview";
import { SampleScenarioMetaPanel } from "./SampleScenarioMetaPanel";

import "./SampleScenarioCatalogPreview.scss";

type SampleScenarioCatalogPreviewProps = {
  scenario: RhSampleScenarioDetail;
};

export const SampleScenarioCatalogPreview = ({
  scenario,
}: SampleScenarioCatalogPreviewProps) => (
  <div className="sample-scenario-catalog-preview">
    <div className="sample-scenario-catalog-preview__meta">
      <h3 className="sample-scenario-catalog-preview__heading">
        Session answers and rent
      </h3>
      <SampleScenarioMetaPanel
        defaults={scenario.defaults}
        meta={scenario.meta}
      />
    </div>
    <div className="sample-scenario-catalog-preview__table">
      <h3 className="sample-scenario-catalog-preview__heading">
        Registration years
      </h3>
      <SampleRowsPreview rows={scenario.rows} />
    </div>
  </div>
);
