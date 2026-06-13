import { HandsAndHeadAction } from "#/types/core/actions";
import { HandsAndHeadEventType } from "#/types/core/base";
import {
  isCommandAction,
  isCommandObservation,
  isHandsAndHeadAction,
  isHandsAndHeadObservation,
} from "#/types/core/guards";
import { HandsAndHeadObservation } from "#/types/core/observations";

const COMMON_NO_RENDER_LIST: HandsAndHeadEventType[] = [
  "system",
  "agent_state_changed",
  "change_agent_state",
];

const ACTION_NO_RENDER_LIST: HandsAndHeadEventType[] = ["recall"];

const OBSERVATION_NO_RENDER_LIST: HandsAndHeadEventType[] = ["think"];

export const shouldRenderEvent = (
  event: HandsAndHeadAction | HandsAndHeadObservation,
) => {
  if (isHandsAndHeadAction(event)) {
    if (isCommandAction(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(ACTION_NO_RENDER_LIST);
    return !noRenderList.includes(event.action);
  }

  if (isHandsAndHeadObservation(event)) {
    if (isCommandObservation(event) && event.source === "user") {
      // For user commands, we always hide them from the chat interface
      return false;
    }

    const noRenderList = COMMON_NO_RENDER_LIST.concat(
      OBSERVATION_NO_RENDER_LIST,
    );
    return !noRenderList.includes(event.observation);
  }

  return true;
};

export const hasUserEvent = (
  events: (HandsAndHeadAction | HandsAndHeadObservation)[],
) =>
  events.some((event) => isHandsAndHeadAction(event) && event.source === "user");
