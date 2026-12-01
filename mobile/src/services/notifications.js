import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

async function prepareAndroidChannel() {
  if (Notifications.setNotificationChannelAsync) {
    await Notifications.setNotificationChannelAsync("smart-farm-alerts", {
      name: "Cảnh báo nông trại",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#216B49"
    });
  }
}

export async function showLocalAlertNotification(alert) {
  await prepareAndroidChannel();
  const permissions = await Notifications.getPermissionsAsync();
  let status = permissions.status;
  if (status !== "granted") {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }
  if (status !== "granted") return false;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: alert.title || "Cảnh báo nông trại",
      body: alert.message || "Có sự kiện mới cần kiểm tra.",
      data: {
        alertId: String(alert._id || alert.id || ""),
        type: alert.type || "farm_alert"
      }
    },
    trigger: null
  });
  return true;
}
