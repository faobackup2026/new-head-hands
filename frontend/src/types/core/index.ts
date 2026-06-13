import { HandsAndHeadAction } from "./actions";
import { HandsAndHeadObservation } from "./observations";
import { HandsAndHeadVariance } from "./variances";

/**
 * @deprecated Will be removed once we fully transition to v1 events
 */
export type HandsAndHeadParsedEvent =
  | HandsAndHeadAction
  | HandsAndHeadObservation
  | HandsAndHeadVariance;
