import type { RhStandardizedTableRow } from "../../../api/account";

import { formatMoney } from "./sampleDataFormatting";

import "./SampleRowsPreview.scss";

type SampleRowsPreviewProps = {
  rows: readonly RhStandardizedTableRow[];
};

export const SampleRowsPreview = ({ rows }: SampleRowsPreviewProps) => (
  <div className="sample-rows-preview">
    <table className="sample-rows-preview__table">
      <thead>
        <tr>
          <th scope="col">Year</th>
          <th scope="col">Apt status</th>
          <th scope="col">Legal rent</th>
          <th scope="col">Pref. rent</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={row.reg_year ?? `row-${index}`}>
            <td>{row.reg_year ?? "—"}</td>
            <td>{row.apt_stat ?? "—"}</td>
            <td>{formatMoney(row.legal_regulated_rent)}</td>
            <td>{formatMoney(row.prefer_rent)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="sample-rows-preview__note">
      {rows.length} registration year{rows.length === 1 ? "" : "s"} — read only
      preview.
    </p>
  </div>
);
