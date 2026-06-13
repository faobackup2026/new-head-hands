import { HandsAndHeadParsedEvent } from ".";
import {
  UserMessageAction,
  AssistantMessageAction,
  HandsAndHeadAction,
  SystemMessageAction,
  CommandAction,
  FinishAction,
  TaskTrackingAction,
} from "./actions";
import {
  AgentStateChangeObservation,
  CommandObservation,
  ErrorObservation,
  MCPObservation,
  HandsAndHeadObservation,
  TaskTrackingObservation,
} from "./observations";
import { StatusUpdate } from "./variances";

export const isHandsAndHeadEvent = (
  event: unknown,
): event is HandsAndHeadParsedEvent =>
  typeof event === "object" &&
  event !== null &&
  "id" in event &&
  "source" in event &&
  "message" in event &&
  "timestamp" in event;

export const isHandsAndHeadAction = (
  event: HandsAndHeadParsedEvent,
): event is HandsAndHeadAction => "action" in event;

export const isHandsAndHeadObservation = (
  event: HandsAndHeadParsedEvent,
): event is HandsAndHeadObservation => "observation" in event;

export const isUserMessage = (
  event: HandsAndHeadParsedEvent,
): event is UserMessageAction =>
  isHandsAndHeadAction(event) &&
  event.source === "user" &&
  event.action === "message";

export const isAssistantMessage = (
  event: HandsAndHeadParsedEvent,
): event is AssistantMessageAction =>
  isHandsAndHeadAction(event) &&
  event.source === "agent" &&
  (event.action === "message" || event.action === "finish");

export const isErrorObservation = (
  event: HandsAndHeadParsedEvent,
): event is ErrorObservation =>
  isHandsAndHeadObservation(event) && event.observation === "error";

export const isCommandAction = (
  event: HandsAndHeadParsedEvent,
): event is CommandAction => isHandsAndHeadAction(event) && event.action === "run";

export const isAgentStateChangeObservation = (
  event: HandsAndHeadParsedEvent,
): event is AgentStateChangeObservation =>
  isHandsAndHeadObservation(event) && event.observation === "agent_state_changed";

export const isCommandObservation = (
  event: HandsAndHeadParsedEvent,
): event is CommandObservation =>
  isHandsAndHeadObservation(event) && event.observation === "run";

export const isFinishAction = (
  event: HandsAndHeadParsedEvent,
): event is FinishAction =>
  isHandsAndHeadAction(event) && event.action === "finish";

export const isSystemMessage = (
  event: HandsAndHeadParsedEvent,
): event is SystemMessageAction =>
  isHandsAndHeadAction(event) && event.action === "system";

export const isRejectObservation = (
  event: HandsAndHeadParsedEvent,
): event is HandsAndHeadObservation =>
  isHandsAndHeadObservation(event) && event.observation === "user_rejected";

export const isMcpObservation = (
  event: HandsAndHeadParsedEvent,
): event is MCPObservation =>
  isHandsAndHeadObservation(event) && event.observation === "mcp";

export const isTaskTrackingAction = (
  event: HandsAndHeadParsedEvent,
): event is TaskTrackingAction =>
  isHandsAndHeadAction(event) && event.action === "task_tracking";

export const isTaskTrackingObservation = (
  event: HandsAndHeadParsedEvent,
): event is TaskTrackingObservation =>
  isHandsAndHeadObservation(event) && event.observation === "task_tracking";

export const isStatusUpdate = (event: unknown): event is StatusUpdate =>
  typeof event === "object" &&
  event !== null &&
  "status_update" in event &&
  "type" in event &&
  "id" in event;

export const isActionOrObservation = (
  event: HandsAndHeadParsedEvent,
): event is HandsAndHeadAction | HandsAndHeadObservation =>
  isHandsAndHeadAction(event) || isHandsAndHeadObservation(event);
