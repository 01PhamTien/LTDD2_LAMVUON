import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { farmApi } from "../api/client";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true
  })
});

export async function prepareAndroidChannel() {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync("smart-farm-alerts", {
    name: "Cảnh báo nông trại",
    description: "Thông báo từ hệ thống giám sát Smart Farm",
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#216B49"
  });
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

async function saveNativePushToken(tokenValue) {
  const token = typeof tokenValue === "string" ? tokenValue : tokenValue?.data;
  if (typeof token !== "string" || !token.trim()) {
    throw new Error("Khong lay duoc native push token tu Android.");
  }
  await farmApi.registerPushToken(token.trim());
  return true;
}

export async function registerForRemotePushNotifications() {
  if (Platform.OS !== "android") {
    return { registered: false, reason: "Ban dau chi cau hinh FCM cho Android." };
  }

  await prepareAndroidChannel();
  const current = await Notifications.getPermissionsAsync();
  let status = current.status;
  if (status !== "granted") {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }
  if (status !== "granted") {
    return { registered: false, reason: "Nguoi dung chua cap quyen thong bao." };
  }

  const nativeToken = await Notifications.getDevicePushTokenAsync();
  await saveNativePushToken(nativeToken);
  return { registered: true };
}

export function listenForPushTokenChanges(onRegistered, onError) {
  const subscription = Notifications.addPushTokenListener(async (token) => {
    try {
      await saveNativePushToken(token);
      onRegistered?.();
    } catch (error) {
      onError?.(error);
    }
  });
  return () => subscription.remove();
}
