import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import type { RhStandardizedTableRow } from "../../../api/account";

import "./SampleRowsPreview.scss";

type SampleRowsPreviewProps = {
  rows: readonly RhStandardizedTableRow[];
};

const formatMoney = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "—";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
};

export const SampleRowsPreview = ({ rows }: SampleRowsPreviewProps) => {
  const { i18n } = useLingui();

  return (
    <div className="sample-rows-preview">
      <table className="sample-rows-preview__table">
        <thead>
          <tr>
            <th scope="col">
              <Trans>Year</Trans>
            </th>
            <th scope="col">
              <Trans>Apt status</Trans>
            </th>
            <th scope="col">
              <Trans>Legal rent</Trans>
            </th>
            <th scope="col">
              <Trans>Pref. rent</Trans>
            </th>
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
        <Trans>
          {rows.length} registration year{rows.length === 1 ? "" : "s"} — read
          only preview.
        </Trans>
      </p>
      <p className="sample-rows-preview__locale-hint" hidden>
        {i18n.locale}
      </p>
    </div>
  );
};
