import { env } from "../config/env.js";
import { eventBus } from "../lib/event-bus.js";
import { createAlert, findRecentAlert } from "../repositories/store.js";
import { sendAlertNotification } from "./notification.service.js";

export function evaluateRules(data, thresholds = env.thresholds) {
  const alerts = [];
  if (data.temperature > thresholds.temperatureMax) {
    alerts.push({ type: "temperature_high", severity: "warning", title: "Nhiệt độ cao", message: "Nhiệt độ " + data.temperature + "°C vượt ngưỡng " + thresholds.temperatureMax + "°C." });
  }
  if (data.temperature < thresholds.temperatureMin) {
    alerts.push({ type: "temperature_low", severity: "warning", title: "Nhiệt độ thấp", message: "Nhiệt độ " + data.temperature + "°C thấp hơn ngưỡng " + thresholds.temperatureMin + "°C." });
  }
  if (data.soilMoisture < thresholds.soilMoistureMin) {
    alerts.push({ type: "soil_dry", severity: "warning", title: "Đất thiếu độ ẩm", message: "Độ ẩm đất " + data.soilMoisture + "% thấp hơn ngưỡng " + thresholds.soilMoistureMin + "%." });
  }
  if (data.gasLevel >= thresholds.gasLevelMax) {
    alerts.push({ type: "gas_high", severity: "critical", title: "Cảnh báo khí gas", message: "Chỉ số gas mô phỏng đạt " + data.gasLevel + ", vượt ngưỡng " + thresholds.gasLevelMax + "." });
  }
  if (data.flameDetected === true) {
    alerts.push({ type: "fire_detected", severity: "critical", title: "Phát hiện tín hiệu cháy", message: "Đầu vào mô phỏng cảm biến lửa đang được kích hoạt." });
  }
  if (data.motionDetected === true) {
    alerts.push({ type: "intrusion_detected", severity: "critical", title: "Phát hiện chuyển động", message: "Cảm biến PIR phát hiện chuyển động trong khu vực giám sát." });
  }
  return alerts;
}

export async function processTelemetryAlerts(data) {
  const candidates = evaluateRules(data);
  const created = [];
  const since = new Date(Date.now() - env.alertCooldownMs);
  for (const candidate of candidates) {
    const existing = await findRecentAlert({
      farmId: data.farmId, deviceId: data.deviceId, type: candidate.type, since
    });
    if (existing) continue;
    const alert = await createAlert({
      ...candidate, farmId: data.farmId, deviceId: data.deviceId,
      status: "open", createdAt: new Date()
    });
    created.push(alert);
    eventBus.emit("alert", alert);
    sendAlertNotification(alert).catch((error) => console.warn("[FCM] Gui thong bao that bai:", error.message));
  }
  return created;
}
