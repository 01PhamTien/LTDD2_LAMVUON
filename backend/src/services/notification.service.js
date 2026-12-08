import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { env } from "../config/env.js";
import { getDevice } from "../repositories/store.js";

let messagingPromise;

async function loadServiceAccount() {
  if (env.firebaseServiceAccountJson) return JSON.parse(env.firebaseServiceAccountJson);
  if (env.firebaseServiceAccountPath) {
    const filePath = resolve(process.cwd(), env.firebaseServiceAccountPath);
    const content = await readFile(filePath, "utf8");
    return JSON.parse(content);
  }
  return null;
}

async function getMessaging() {
  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) return null;
  if (!messagingPromise) {
    messagingPromise = (async () => {
      const imported = await import("firebase-admin");
      const admin = imported.default || imported;
      if (!admin.apps.length) {
        const serviceAccount = await loadServiceAccount();
        if (!serviceAccount?.project_id || !serviceAccount?.private_key || !serviceAccount?.client_email) {
          throw new Error("Firebase service account thieu project_id, private_key hoac client_email.");
        }
        admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
      }
      return admin.messaging();
    })().catch((error) => {
      messagingPromise = null;
      throw error;
    });
  }
  return messagingPromise;
}

async function sendToDevice({ farmId, deviceId, title, body, data = {} }) {
  const device = await getDevice(deviceId, farmId);
  const tokens = device?.pushTokens || [];
  if (!tokens.length) {
    return { sent: 0, failed: 0, skipped: true, reason: "Chua co FCM token dang ky cho thiet bi." };
  }

  const messaging = await getMessaging();
  if (!messaging) {
    return { sent: 0, failed: 0, skipped: true, reason: "Chua cau hinh Firebase service account." };
  }

  const result = await messaging.sendEachForMulticast({
    tokens,
    notification: { title, body },
    data: Object.fromEntries(Object.entries(data).map(([key, value]) => [key, String(value)])),
    android: {
      priority: "high",
      notification: {
        channelId: "smart-farm-alerts",
        sound: "default"
      }
    }
  });

  const invalidTokens = [];
  result.responses.forEach((response, index) => {
    const code = response.error?.code;
    if (code === "messaging/registration-token-not-registered" || code === "messaging/invalid-registration-token") {
      invalidTokens.push(tokens[index]);
    }
  });

  if (invalidTokens.length) {
    const { removePushTokens } = await import("../repositories/store.js");
    await removePushTokens({ farmId, deviceId, tokens: invalidTokens });
  }

  return { sent: result.successCount, failed: result.failureCount };
}

export async function sendAlertNotification(alert) {
  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) {
    return { sent: 0, skipped: true, reason: "Chua cau hinh Firebase service account." };
  }
  return sendToDevice({
    farmId: alert.farmId,
    deviceId: alert.deviceId,
    title: alert.title,
    body: alert.message,
    data: {
      alertId: alert._id,
      farmId: alert.farmId,
      deviceId: alert.deviceId,
      type: alert.type
    }
  });
}

export async function sendTestNotification({ farmId, deviceId }) {
  if (!env.firebaseServiceAccountJson && !env.firebaseServiceAccountPath) {
    const error = new Error("Chua cau hinh Firebase service account.");
    error.status = 503;
    throw error;
  }
  const result = await sendToDevice({
    farmId,
    deviceId,
    title: "Smart Farm – Thông báo thử",
    body: "Firebase Cloud Messaging đã gửi thông báo kiểm tra.",
    data: { type: "test", farmId, deviceId }
  });
  if (result.skipped) {
    const error = new Error(result.reason);
    error.status = 409;
    throw error;
  }
  return result;
}
