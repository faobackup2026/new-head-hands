export type HandsAndHeadEventType =
  | "message"
  | "system"
  | "agent_state_changed"
  | "change_agent_state"
  | "run"
  | "read"
  | "write"
  | "edit"
  | "run_ipython"
  | "delegate"
  | "browse"
  | "browse_interactive"
  | "reject"
  | "think"
  | "finish"
  | "error"
  | "recall"
  | "mcp"
  | "call_tool_mcp"
  | "task_tracking"
  | "user_rejected";

export type HandsAndHeadSourceType = "agent" | "user" | "environment" | "hook";

interface HandsAndHeadBaseEvent {
  id: number;
  source: HandsAndHeadSourceType;
  message: string;
  timestamp: string; // ISO 8601
}

export interface HandsAndHeadActionEvent<
  T extends HandsAndHeadEventType,
> extends HandsAndHeadBaseEvent {
  action: T;
  args: Record<string, unknown>;
}

export interface HandsAndHeadObservationEvent<
  T extends HandsAndHeadEventType,
> extends HandsAndHeadBaseEvent {
  cause: number;
  observation: T;
  content: string;
  extras: Record<string, unknown>;
}
