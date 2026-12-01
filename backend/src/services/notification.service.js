import { env } from "../config/env.js";
import { getDevice } from "../repositories/store.js";

let messagingPromise;

async function getMessaging() {
  if (!env.firebaseServiceAccountJson) return null;
  if (!messagingPromise) {
    messagingPromise = (async () => {
      const imported = await import("firebase-admin");
      const admin = imported.default || imported;
      if (!admin.apps.length) {
        const serviceAccount = JSON.parse(env.firebaseServiceAccountJson);
        admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
      }
      return admin.messaging();
    })();
  }
  return messagingPromise;
}

export async function sendAlertNotification(alert) {
  const device = await getDevice(alert.deviceId, alert.farmId);
  const tokens = device?.pushTokens || [];
  if (!tokens.length || !env.firebaseServiceAccountJson) return { sent: 0, skipped: true };
  const messaging = await getMessaging();
  const result = await messaging.sendEachForMulticast({
    tokens,
    notification: { title: alert.title, body: alert.message },
    data: {
      alertId: String(alert._id),
      farmId: alert.farmId,
      deviceId: alert.deviceId,
      type: alert.type
    }
  });
  return { sent: result.successCount, failed: result.failureCount };
}
