const now = Date.now();

export const demoReadings = Array.from({ length: 12 }, (_item, index) => ({
  _id: "demo-reading-" + index,
  farmId: "farm_01",
  deviceId: "device_01",
  source: "demo",
  temperature: Number((27 + Math.sin(index / 2) * 2).toFixed(1)),
  humidity: Math.round(62 + Math.cos(index / 3) * 5),
  soilMoisture: Math.round(48 + Math.sin(index / 2.5) * 8),
  gasLevel: 110 + index * 4,
  flameDetected: false,
  motionDetected: false,
  pumpOn: false,
  fanOn: false,
  recordedAt: new Date(now - (11 - index) * 5 * 60000).toISOString()
}));

export const demoAlerts = [
  {
    _id: "demo-alert-1",
    type: "soil_dry",
    severity: "warning",
    title: "Độ ẩm đất thấp",
    message: "Độ ẩm đất đang ở mức 28%, cần kiểm tra nhu cầu tưới.",
    status: "open",
    createdAt: new Date(now - 18 * 60000).toISOString()
  },
  {
    _id: "demo-alert-2",
    type: "temperature_high",
    severity: "warning",
    title: "Nhiệt độ tăng",
    message: "Nhiệt độ mô phỏng đang tiến gần ngưỡng cảnh báo.",
    status: "acknowledged",
    createdAt: new Date(now - 2 * 60 * 60000).toISOString()
  }
];

export const demoOverview = {
  farmId: "farm_01",
  latest: demoReadings[demoReadings.length - 1],
  devices: [{
    farmId: "farm_01",
    deviceId: "device_01",
    source: "demo",
    online: false,
    pumpOn: false,
    fanOn: false,
    lastSeenAt: new Date(now - 60000).toISOString()
  }],
  openAlertCount: 1,
  recentAlerts: demoAlerts.filter((item) => item.status === "open")
};
