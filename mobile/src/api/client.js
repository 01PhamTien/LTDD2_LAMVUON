import { API_BASE_URL, FARM_ID, DEVICE_ID } from "../config";

async function request(path, options = {}) {
  const response = await fetch(API_BASE_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload || payload.success !== true) {
    throw new Error(payload?.message || "Khong the ket noi Backend (" + response.status + ").");
  }
  return payload.data;
}

export const farmApi = {
  getOverview: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/overview"),
  getReadings: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/readings?limit=30"),
  getAlerts: () => request("/farms/" + encodeURIComponent(FARM_ID) + "/alerts?limit=50"),
  getDevices: () => request("/devices?farmId=" + encodeURIComponent(FARM_ID)),
  controlDevice: (payload) => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/control", {
    method: "POST",
    body: JSON.stringify({ farmId: FARM_ID, ...payload })
  }),
  registerPushToken: (token) => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/push-token", {
    method: "PUT",
    body: JSON.stringify({ farmId: FARM_ID, token })
  }),
  testPushNotification: () => request("/devices/" + encodeURIComponent(DEVICE_ID) + "/test-notification", {
    method: "POST",
    body: JSON.stringify({ farmId: FARM_ID })
  }),
  acknowledgeAlert: (alertId) => request("/alerts/" + encodeURIComponent(alertId) + "/acknowledge", {
    method: "PATCH",
    body: JSON.stringify({})
  })
};
