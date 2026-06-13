import { HandsAndHeadAction } from "#/types/core/actions";
import { HandsAndHeadObservation } from "#/types/core/observations";

export const MAX_CONTENT_LENGTH = 1000;

export const getDefaultEventContent = (
  event: HandsAndHeadAction | HandsAndHeadObservation,
): string => `\`\`\`json\n${JSON.stringify(event, null, 2)}\n\`\`\``;
