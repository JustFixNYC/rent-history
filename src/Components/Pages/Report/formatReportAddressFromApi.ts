import type { RhReportPropertyAddress } from "../../../api/account";

import type { ReportAddressLines } from "./formatReportAddressLines";

/** Map `GET /rh/history/report-content` `property_address` for hero display. */
export const formatReportAddressFromApi = (
  propertyAddress: RhReportPropertyAddress
): ReportAddressLines => {
  const street = propertyAddress.street_address?.trim() ?? "";
  const cityStateZip = propertyAddress.city_state_zip?.trim() ?? "";
  if (street.length === 0 && cityStateZip.length === 0) {
    return null;
  }

  const unit = propertyAddress.apartment?.trim() ?? "";

  return {
    street,
    unit: unit.length > 0 ? unit : null,
    cityStateZip,
  };
};
