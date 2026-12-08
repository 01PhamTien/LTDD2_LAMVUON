export function applyDeviceCommand(currentState, command, identity) {
  if (!command || typeof command !== "object" || Array.isArray(command)) return null;
  if (command.schemaVersion !== undefined && Number(command.schemaVersion) !== 1) return null;
  if (command.farmId && command.farmId !== identity.farmId) return null;
  if (command.deviceId && command.deviceId !== identity.deviceId) return null;

  const nextState = { ...currentState };
  let changed = false;

  if (typeof command.pumpOn === "boolean") {
    nextState.pumpOn = command.pumpOn;
    changed = true;
  }
  if (typeof command.fanOn === "boolean") {
    nextState.fanOn = command.fanOn;
    changed = true;
  }

  return changed ? nextState : null;
}

export function createDeviceStatus({
  farmId,
  deviceId,
  source = "simulator",
  state,
  online = true,
  recordedAt = new Date()
}) {
  return {
    schemaVersion: 1,
    farmId,
    deviceId,
    source,
    online,
    pumpOn: Boolean(state.pumpOn),
    fanOn: Boolean(state.fanOn),
    recordedAt: new Date(recordedAt).toISOString()
  };
}
