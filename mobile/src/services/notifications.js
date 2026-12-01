import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

export async function showLocalAlertNotification(alert) {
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
