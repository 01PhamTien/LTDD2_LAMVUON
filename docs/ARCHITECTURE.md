# Smart Farm Architecture

## Agreed development principle

**Simulation First, Hardware Ready.** The first implementation runs without physical devices. The IoT firmware/simulator is an independently replaceable data source. When physical ESP32 boards arrive, they must publish the same MQTT topics and JSON schema so the backend and mobile app do not need source-specific rewrites.

## System responsibilities

1. **IoT source (Wokwi now, physical ESP32 later)**
   - Read or simulate environmental and security sensor values.
   - Publish telemetry and device status over MQTT.
   - Subscribe to device-control commands.
   - Report actuator state after applying a command.
2. **MQTT broker (HiveMQ Cloud)**
   - Route telemetry, status, alert, and control messages.
3. **Node.js backend**
   - Validate incoming messages.
   - Normalize and process telemetry.
   - Evaluate alert rules.
   - Persist readings, alerts, and device state.
   - Expose REST endpoints to the mobile app.
   - Send Firebase Cloud Messaging notifications for qualifying alerts.
4. **React Native mobile app**
   - Dashboard and live/latest readings.
   - Sensor history and alert history.
   - Device state and control actions.
   - Push-notification handling.

## MQTT topic contract

Use a consistent device-scoped namespace:

- `smartfarm/{farmId}/{deviceId}/telemetry`
- `smartfarm/{farmId}/{deviceId}/alerts`
- `smartfarm/{farmId}/{deviceId}/status`
- `smartfarm/{farmId}/{deviceId}/control`

Control messages flow from backend to device. Telemetry/status/alerts flow from device to backend. The backend must validate `farmId` and `deviceId` against the topic and payload.

## Telemetry schema v1

```json
{
  "schemaVersion": 1,
  "farmId": "farm_01",
  "deviceId": "device_01",
  "source": "wokwi",
  "temperature": 28.5,
  "humidity": 65,
  "soilMoisture": 42,
  "gasLevel": 120,
  "flameDetected": false,
  "motionDetected": false,
  "pumpOn": false,
  "fanOn": false,
  "recordedAt": "2026-12-01T07:00:00.000Z"
}
```

Rules:
- `source` is metadata (`wokwi`, `simulator`, or `esp32`); business logic must not depend on it.
- Sensor values use documented units and ranges. Soil moisture is normalized to 0–100%.
- `recordedAt` is ISO-8601 UTC. Backend also records its own `receivedAt`.
- Missing/invalid fields are rejected or marked unavailable; never silently treated as safe values.
- Real and simulated devices publish the same schema version.

## Alert rules (initial configurable defaults)

- Temperature above/below configured farm thresholds.
- Soil moisture below configured threshold.
- Gas level above configured threshold.
- Flame detected.
- Motion detected while security monitoring is enabled.

The backend is the authoritative rule evaluator. Device-side warnings may be added later, but must not replace server-side validation and alert history.

## Simulation plan

Start with Wokwi ESP32 and virtual sensors/actuators. For scenarios not represented by a physical Wokwi component, use an explicitly labeled simulated input or backend test fixture. A software-only simulator may also publish the same MQTT contract for repeatable integration tests.

## Hardware replacement checklist

1. Flash the agreed firmware to the physical ESP32.
2. Configure Wi-Fi and MQTT credentials using local secrets.
3. Keep the same topic structure and telemetry schema.
4. Change only `source` to `esp32` and calibrate sensor mappings/units.
5. Verify reconnect, retained/LWT status if used, QoS, and command acknowledgements.
6. Run end-to-end tests before considering the hardware source production-ready.

## Security

- Use TLS MQTT and authenticated broker credentials.
- Never commit credentials, Firebase service-account keys, tokens, or `.env`.
- Validate control commands and restrict who can publish to control topics.
- Use command IDs and acknowledgements to avoid ambiguous actuator state.
