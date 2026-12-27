import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";
import { COLORS, cardShadow } from "./src/components/ui";
import { useFarmData } from "./src/hooks/useFarmData";
import { farmApi } from "./src/api/client";
import {
  listenForPushTokenChanges,
  registerForRemotePushNotifications,
  showLocalAlertNotification
} from "./src/services/notifications";
import DashboardScreen from "./src/screens/DashboardScreen";
import SensorsScreen from "./src/screens/SensorsScreen";
import DevicesScreen from "./src/screens/DevicesScreen";
import AlertsScreen from "./src/screens/AlertsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const TABS = [
  { key: "dashboard", icon: "🏡", label: "Trang chủ" },
  { key: "sensors", icon: "🌿", label: "Cảm biến" },
  { key: "devices", icon: "🚿", label: "Thiết bị" },
  { key: "alerts", icon: "🔔", label: "Cảnh báo" },
  { key: "settings", icon: "⚙️", label: "Cài đặt" }
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return "Chào buổi sáng nhé ☀️";
  if (hour < 14) return "Buổi trưa mát mẻ 🌤️";
  if (hour < 18) return "Chào buổi chiều nha 🍃";
  return "Buổi tối yên bình 🌙";
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [remotePushReady, setRemotePushReady] = useState(false);
  const [registeringPush, setRegisteringPush] = useState(false);
  const [pushRegistrationError, setPushRegistrationError] = useState("");
  const data = useFarmData();
  const seenAlertIds = useRef(new Set());
  const hasSeededAlerts = useRef(false);
  const pushRegistrationInFlight = useRef(false);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.35, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const registerPush = useCallback(async () => {
    if (!data.connected || pushRegistrationInFlight.current || remotePushReady) return;
    pushRegistrationInFlight.current = true;
    setRegisteringPush(true);
    setPushRegistrationError("");
    try {
      const result = await registerForRemotePushNotifications();
      if (result.registered) {
        setRemotePushReady(true);
        setPushRegistrationError("");
        console.log("[FCM] Native FCM token da duoc dang ky voi Backend.");
      } else {
        setPushRegistrationError(result.reason || "Chua dang ky duoc FCM token.");
      }
    } catch (error) {
      setPushRegistrationError(error.message || "Khong lay duoc FCM token.");
      console.warn("[FCM] Dang ky native token that bai:", error.message);
    } finally {
      pushRegistrationInFlight.current = false;
      setRegisteringPush(false);
    }
  }, [data.connected, remotePushReady]);

  useEffect(() => {
    if (data.connected && !remotePushReady) registerPush();
  }, [data.connected, remotePushReady, registerPush]);

  useEffect(() => listenForPushTokenChanges(
    () => {
      setRemotePushReady(true);
      setPushRegistrationError("");
    },
    (error) => {
      setPushRegistrationError(error.message || "Cap nhat FCM token that bai.");
      console.warn("[FCM] Cap nhat token that bai:", error.message);
    }
  ), []);

  useEffect(() => {
    if (!data.connected) return;
    if (!hasSeededAlerts.current) {
      data.alerts.forEach((item) => seenAlertIds.current.add(String(item._id || item.id)));
      hasSeededAlerts.current = true;
      return;
    }
    data.alerts.forEach((item) => {
      const id = String(item._id || item.id);
      if (!seenAlertIds.current.has(id)) {
        seenAlertIds.current.add(id);
        if (item.status === "open" && !remotePushReady) {
          showLocalAlertNotification(item).catch(() => {});
        }
      }
    });
  }, [data.alerts, data.connected, remotePushReady]);

  async function testNotification() {
    try {
      const sent = await showLocalAlertNotification({
        title: "Smart Farm 🌱",
        message: "Thông báo cục bộ đang hoạt động trên ứng dụng."
      });
      if (!sent) Alert.alert("Chưa cấp quyền", "Hãy cấp quyền thông báo cho ứng dụng trong cài đặt điện thoại.");
    } catch (error) {
      Alert.alert("Không thể gửi thông báo", error.message);
    }
  }

  async function testRemoteNotification() {
    try {
      const result = await farmApi.testPushNotification();
      Alert.alert("Đã gửi Firebase Push", "Firebase chấp nhận " + result.sent + " thông báo.");
    } catch (error) {
      Alert.alert("Không thể gửi Firebase Push", error.message);
    }
  }

  async function controlDevice(payload) {
    await data.sendControl(payload);
  }

  async function acknowledgeAlert(alertId) {
    await data.acknowledge(alertId);
  }

  const device = data.overview?.devices?.[0] || null;
  const openAlertsCount = data.alerts.filter((item) => item.status === "open").length;
  let screen = null;

  if (activeTab === "dashboard") {
    screen = (
      <DashboardScreen
        {...data}
        onRefresh={() => data.refresh(true)}
        onNavigate={setActiveTab}
        onControl={controlDevice}
      />
    );
  } else if (activeTab === "sensors") {
    screen = <SensorsScreen readings={data.readings} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} />;
  } else if (activeTab === "devices") {
    screen = <DevicesScreen device={device} connected={data.connected} usingDemoData={data.usingDemoData} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onControl={controlDevice} />;
  } else if (activeTab === "alerts") {
    screen = <AlertsScreen alerts={data.alerts} connected={data.connected} refreshing={data.refreshing} onRefresh={() => data.refresh(true)} onAcknowledge={acknowledgeAlert} />;
  } else {
    screen = (
      <SettingsScreen
        connected={data.connected}
        usingDemoData={data.usingDemoData}
        error={data.error}
        refreshing={data.refreshing}
        remotePushReady={remotePushReady}
        registeringPush={registeringPush}
        pushRegistrationError={pushRegistrationError}
        onRefresh={() => data.refresh(true)}
        onTestNotification={testNotification}
        onTestRemoteNotification={testRemoteNotification}
        onRegisterPush={registerPush}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>{getGreeting()}</Text>
          <Text style={styles.title}>Khu Vườn Nhỏ</Text>
        </View>
        <View
          style={[
            styles.connection,
            data.connected
              ? { backgroundColor: COLORS.greenSoft, borderColor: COLORS.greenBorder }
              : { backgroundColor: COLORS.amberSoft, borderColor: COLORS.amberBorder }
          ]}
        >
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor: data.connected ? "#2FA364" : "#D98A22",
                opacity: data.connected ? pulse : 1
              }
            ]}
          />
          <Text style={[styles.connectionText, { color: data.connected ? COLORS.greenDark : COLORS.amber }]}>
            {data.connected ? "LIVE" : "DEMO"}
          </Text>
        </View>
      </View>

      <View style={styles.content}>{screen}</View>

      <View style={styles.bottomWrap}>
        <View style={[styles.bottomNav, cardShadow("#5A422D", 0.12)]}>
          {TABS.map((tab) => {
            const selected = activeTab === tab.key;
            const showBadge = tab.key === "alerts" && openAlertsCount > 0;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={styles.tabButton}
              >
                <View style={[styles.tabIconWrap, selected && styles.tabIconWrapActive]}>
                  <Text style={styles.tabIcon}>{tab.icon}</Text>
                  {showBadge ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{openAlertsCount > 9 ? "9+" : openAlertsCount}</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 0) : 0
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  eyebrow: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: "700"
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 2,
    letterSpacing: -0.3
  },
  connection: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 6
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4
  },
  connectionText: {
    fontSize: 10.5,
    fontWeight: "900",
    letterSpacing: 0.4
  },
  content: {
    flex: 1
  },
  bottomWrap: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: Platform.OS === "ios" ? 8 : 10,
    backgroundColor: COLORS.background
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingVertical: 7,
    paddingHorizontal: 6
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3
  },
  tabIconWrap: {
    width: 44,
    height: 30,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center"
  },
  tabIconWrapActive: {
    backgroundColor: COLORS.greenSoft,
    borderWidth: 1,
    borderColor: COLORS.greenBorder
  },
  tabIcon: {
    fontSize: 17
  },
  tabLabel: {
    color: COLORS.muted,
    fontSize: 9.5,
    fontWeight: "700"
  },
  tabLabelActive: {
    color: COLORS.greenDark,
    fontWeight: "900"
  },
  badge: {
    position: "absolute",
    top: -3,
    right: 2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: COLORS.red,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center"
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 8.5,
    fontWeight: "900"
  }
});
