import type { TimelineFindingType } from "../../types";
import { composeDestabSubRehabPosthstpa } from "./destabSubRehabPosthstpa";
import { composeMissingReg } from "./missingReg";
import { composeNoFinding } from "./noFinding";
import { composeExpiredleaseViol } from "./expiredleaseViol";
import { composeMismatchViol } from "./mismatchViol";
import { composeOutdatedPrefViolPosthstpa } from "./outdatedPrefViolPosthstpa";
import { composeOutdatedPrefViolPosthstpaNewTenant } from "./outdatedPrefViolPosthstpaNewTenant";
import { composeOutdatedViolPosthstpa } from "./outdatedViolPosthstpa";
import { composeOutdatedViolPrehstpa } from "./outdatedViolPrehstpa";
import { composeOutdatedViolPrehstpaNewTenant } from "./outdatedViolPrehstpaNewTenant";
import { composePref421aViol } from "./pref421aViol";
import { composeStillStab } from "./stillStab";
import { composeTempExemption } from "./tempExemption";
import { composeDestabHrvdNoViolPrehstpa } from "./destabHrvdNoViolPrehstpa";
import { composeDestabNoViolPrehstpa } from "./destabNoViolPrehstpa";
import { composeDestabNoViolHrvdPrevOverchargePrehstpa } from "./destabNoViolHrvdPrevOverchargePrehstpa";
import { composeDestabNoViolPrevOverchargePrehstpa } from "./destabNoViolPrevOverchargePrehstpa";
import { composeDestabViolPosthstpa } from "./destabViolPosthstpa";
import { composeDestabHrvdViolPrehstpa } from "./destabHrvdViolPrehstpa";
import { composeDestabViolPrehstpa } from "./destabViolPrehstpa";
import { composeIncreaseLegalViolPosthstpa } from "./increaseLegalViolPosthstpa";
import { composeIncreaseNoViolPrehstpa } from "./increaseNoViolPrehstpa";
import { composeIncreasePrefNoViolPosthstpa } from "./increasePrefNoViolPosthstpa";
import { composeIncreasePrefViolPosthstpa } from "./increasePrefViolPosthstpa";
import { composeIncreaseViolPrehstpa } from "./increaseViolPrehstpa";
import { composeNonregNoViolPosthstpa } from "./nonregNoViolPosthstpa";
import { composeNonregNoViolSameTenant } from "./nonregNoViolSameTenant";
import { composeNonregViolPosthstpaNewTenant } from "./nonregViolPosthstpaNewTenant";
import { composeNonregEndLegalViolPosthstpaOvercharge } from "./nonregEndLegalViolPosthstpaOvercharge";
import { composeNonregEndPrefrentViolPosthstpaOvercharge } from "./nonregEndPrefrentViolPosthstpaOvercharge";
import { composeNonregEndPrefrentViolPosthstpaOverchargeNewTenant } from "./nonregEndPrefrentViolPosthstpaOverchargeNewTenant";
import { composeNonregEndViolPrehstpaOvercharge } from "./nonregEndViolPrehstpaOvercharge";
import { composeNonregEndViolPrehstpaOverchargeNewTenant } from "./nonregEndViolPrehstpaOverchargeNewTenant";
import { composeNonregMiddleViolPosthstpaOvercharge } from "./nonregMiddleViolPosthstpaOvercharge";
import { composeNonregEnd } from "./nonregEnd";
import { composeNonregEndPosthstpa } from "./nonregEndPosthstpa";
import { composeNonregEndPrefrentPosthstpa } from "./nonregEndPrefrentPosthstpa";
import { composeNonregEndPrehstpa } from "./nonregEndPrehstpa";
import { composeNonregMiddlePosthstpa } from "./nonregMiddlePosthstpa";
import { composeNonregMiddlePrehstpa } from "./nonregMiddlePrehstpa";
import { composeNonregMiddleViolPrehstpaOvercharge } from "./nonregMiddleViolPrehstpaOvercharge";
import { composeNonregViolPosthstpaOvercharge } from "./nonregViolPosthstpaOvercharge";
import { composeNonregViolPrehstpaNewTenant } from "./nonregViolPrehstpaNewTenant";
import { composeNonregViolPrehstpaSameTenant } from "./nonregViolPrehstpaSameTenant";
import { composeRevokePrefNoViolPosthstpa } from "./revokePrefNoViolPosthstpa";
import { composeRevokePrefViolPosthstpa } from "./revokePrefViolPosthstpa";
import type { TimelineComposer } from "./types";

export const timelineComposers: Record<TimelineFindingType, TimelineComposer> =
  {
    destab__viol__prehstpa: composeDestabViolPrehstpa,
    destab__hrvd__viol__prehstpa: composeDestabHrvdViolPrehstpa,
    destab__hrvd__no_viol__prehstpa: composeDestabHrvdNoViolPrehstpa,
    destab__no_viol__prehstpa: composeDestabNoViolPrehstpa,
    destab__no_viol__prev_overcharge__prehstpa:
      composeDestabNoViolPrevOverchargePrehstpa,
    destab__no_viol__hrvd__prev_overcharge__prehstpa:
      composeDestabNoViolHrvdPrevOverchargePrehstpa,
    destab__viol__posthstpa: composeDestabViolPosthstpa,
    nonreg__viol__prehstpa__new_tenant: composeNonregViolPrehstpaNewTenant,
    nonreg__viol__prehstpa__same_tenant: composeNonregViolPrehstpaSameTenant,
    nonreg__no_viol__same_tenant: composeNonregNoViolSameTenant,
    increase__viol__prehstpa: composeIncreaseViolPrehstpa,
    increase__no_viol__prehstpa: composeIncreaseNoViolPrehstpa,
    nonreg__viol__posthstpa__new_tenant: composeNonregViolPosthstpaNewTenant,
    nonreg__viol__posthstpa__overcharge: composeNonregViolPosthstpaOvercharge,
    nonreg_middle__viol__prehstpa__overcharge:
      composeNonregMiddleViolPrehstpaOvercharge,
    nonreg_middle__viol__posthstpa__overcharge:
      composeNonregMiddleViolPosthstpaOvercharge,
    nonreg_middle__prehstpa: composeNonregMiddlePrehstpa,
    nonreg_middle__posthstpa: composeNonregMiddlePosthstpa,
    nonreg_end: composeNonregEnd,
    nonreg_end__prehstpa: composeNonregEndPrehstpa,
    nonreg_end__posthstpa: composeNonregEndPosthstpa,
    nonreg_end__prefrent__posthstpa: composeNonregEndPrefrentPosthstpa,
    nonreg_end__viol__prehstpa__overcharge:
      composeNonregEndViolPrehstpaOvercharge,
    nonreg_end__viol__prehstpa__overcharge__new_tenant:
      composeNonregEndViolPrehstpaOverchargeNewTenant,
    nonreg_end_prefrent__viol__posthstpa__overcharge:
      composeNonregEndPrefrentViolPosthstpaOvercharge,
    nonreg_end_prefrent__viol__posthstpa__overcharge__new_tenant:
      composeNonregEndPrefrentViolPosthstpaOverchargeNewTenant,
    nonreg_end_legal__viol__posthstpa__overcharge:
      composeNonregEndLegalViolPosthstpaOvercharge,
    nonreg__no_viol__posthstpa: composeNonregNoViolPosthstpa,
    increase_legal__viol__posthstpa: composeIncreaseLegalViolPosthstpa,
    increase_pref__viol__posthstpa: composeIncreasePrefViolPosthstpa,
    increase_pref__no_viol__posthstpa: composeIncreasePrefNoViolPosthstpa,
    revoke_pref__viol__posthstpa: composeRevokePrefViolPosthstpa,
    revoke_pref__no_viol__posthstpa: composeRevokePrefNoViolPosthstpa,
    pref_421a__viol: composePref421aViol,
    missing_reg: composeMissingReg,
    temp_exemption: composeTempExemption,
    still_stab: composeStillStab,
    destab__sub_rehab__posthstpa: composeDestabSubRehabPosthstpa,
    no_finding: composeNoFinding,
    outdated__viol__prehstpa: composeOutdatedViolPrehstpa,
    outdated__viol__prehstpa__new_tenant: composeOutdatedViolPrehstpaNewTenant,
    outdated__viol__posthstpa: composeOutdatedViolPosthstpa,
    outdated_pref__viol__posthstpa: composeOutdatedPrefViolPosthstpa,
    outdated_pref__viol__posthstpa__new_tenant:
      composeOutdatedPrefViolPosthstpaNewTenant,
    expiredlease__viol: composeExpiredleaseViol,
    mismatch__viol: composeMismatchViol,
  };
