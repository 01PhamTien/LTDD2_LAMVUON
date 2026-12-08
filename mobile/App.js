import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";
import { COLORS } from "./src/components/ui";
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
  { key: "dashboard", icon: "⌂", label: "Tổng quan" },
  { key: "sensors", icon: "◉", label: "Cảm biến" },
  { key: "devices", icon: "⌁", label: "Thiết bị" },
  { key: "alerts", icon: "⚑", label: "Cảnh báo" },
  { key: "settings", icon: "⚙", label: "Cài đặt" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [remotePushReady, setRemotePushReady] = useState(false);
  const [registeringPush, setRegisteringPush] = useState(false);
  const [pushRegistrationError, setPushRegistrationError] = useState("");
  const data = useFarmData();
  const seenAlertIds = useRef(new Set());
  const hasSeededAlerts = useRef(false);
  const pushRegistrationInFlight = useRef(false);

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
        title: "Smart Farm",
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
  let screen = null;

  if (activeTab === "dashboard") {
    screen = (
      <DashboardScreen
        {...data}
        onRefresh={() => data.refresh(true)}
        onNavigate={setActiveTab}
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
          <Text style={styles.eyebrow}>SMART FARM · LTDD2</Text>
          <Text style={styles.title}>Nông trại thông minh</Text>
        </View>
        <View style={styles.connection}>
          <View style={[styles.dot, { backgroundColor: data.connected ? "#2F9A61" : "#D58A22" }]} />
          <Text style={styles.connectionText}>{data.connected ? "LIVE" : "DEMO"}</Text>
        </View>
      </View>

      <View style={styles.content}>{screen}</View>

      <View style={styles.bottomNav}>
        {TABS.map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <Pressable key={tab.key} onPress={() => setActiveTab(tab.key)} style={styles.tabButton}>
              <Text style={[styles.tabIcon, { color: selected ? COLORS.green : COLORS.muted }]}>{tab.icon}</Text>
              <Text style={[styles.tabLabel, { color: selected ? COLORS.green : COLORS.muted, fontWeight: selected ? "900" : "600" }]}>{tab.label}</Text>
              {selected ? <View style={styles.activeIndicator} /> : <View style={styles.inactiveIndicator} />}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  eyebrow: { color: COLORS.green, fontSize: 9, fontWeight: "900", letterSpacing: 1.5 },
  title: { color: COLORS.text, fontSize: 21, fontWeight: "900", marginTop: 4 },
  connection: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 7, gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  connectionText: { color: COLORS.text, fontSize: 10, fontWeight: "900" },
  content: { flex: 1 },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingBottom: 3
  },
  tabButton: { flex: 1, alignItems: "center", justifyContent: "center", minHeight: 52 },
  tabIcon: { fontSize: 20, fontWeight: "800" },
  tabLabel: { fontSize: 9, marginTop: 3 },
  activeIndicator: { height: 3, width: 22, backgroundColor: COLORS.green, borderRadius: 4, marginTop: 5 },
  inactiveIndicator: { height: 3, width: 22, marginTop: 5 }
});
