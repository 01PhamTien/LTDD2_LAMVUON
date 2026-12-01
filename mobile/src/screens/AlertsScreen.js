import React, { useState } from "react";
import { Alert, Text, View } from "react-native";
import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle, formatTime } from "../components/ui";

function severityTone(severity) {
  if (severity === "critical") return "red";
  if (severity === "info") return "blue";
  return "amber";
}

export default function AlertsScreen({ alerts, connected, refreshing, onRefresh, onAcknowledge }) {
  const [busyId, setBusyId] = useState("");

  async function acknowledge(item) {
    if (!connected) {
      Alert.alert("Dữ liệu mẫu", "Cần kết nối Backend để cập nhật trạng thái cảnh báo.");
      return;
    }
    setBusyId(String(item._id));
    try {
      await onAcknowledge(item._id);
    } catch (error) {
      Alert.alert("Không thể cập nhật", error.message);
    } finally {
      setBusyId("");
    }
  }

  const openAlerts = alerts.filter((item) => item.status === "open");
  const closedAlerts = alerts.filter((item) => item.status !== "open");

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle title="Trung tâm cảnh báo" subtitle={openAlerts.length + " cảnh báo đang cần xử lý"} />
        <Card style={{ backgroundColor: openAlerts.length ? COLORS.amberSoft : COLORS.greenSoft, borderColor: "transparent" }}>
          <Text style={{ color: openAlerts.length ? COLORS.amber : COLORS.green, fontSize: 30, fontWeight: "900" }}>{openAlerts.length}</Text>
          <Text style={{ color: openAlerts.length ? COLORS.amber : COLORS.green, fontWeight: "800", marginTop: 3 }}>
            {openAlerts.length ? "Cảnh báo chưa xác nhận" : "Mọi thứ đang ổn định"}
          </Text>
        </Card>
      </View>

      <View>
        <SectionTitle title="Chưa xử lý" />
        {openAlerts.map((item) => (
          <Card key={String(item._id)} style={{ marginBottom: 9, gap: 9 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Pill label={item.severity === "critical" ? "KHẨN CẤP" : "CẦN CHÚ Ý"} tone={severityTone(item.severity)} />
              <Text style={{ color: COLORS.muted, fontSize: 10 }}>{formatTime(item.createdAt)}</Text>
            </View>
            <Text style={{ color: COLORS.text, fontSize: 15, fontWeight: "900" }}>{item.title}</Text>
            <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 18 }}>{item.message}</Text>
            <ActionButton label={busyId === String(item._id) ? "ĐANG CẬP NHẬT..." : "Đánh dấu đã xử lý"} onPress={() => acknowledge(item)} disabled={Boolean(busyId) || !connected} />
          </Card>
        ))}
        {openAlerts.length === 0 ? <Card><Text style={{ color: COLORS.muted, fontSize: 12 }}>Không có cảnh báo đang mở.</Text></Card> : null}
      </View>

      <View>
        <SectionTitle title="Đã xác nhận" />
        {closedAlerts.slice(0, 10).map((item) => (
          <Card key={String(item._id)} style={{ marginBottom: 8, paddingVertical: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ color: COLORS.text, fontWeight: "800", flex: 1 }}>{item.title}</Text>
              <Pill label="Đã xử lý" tone="green" />
            </View>
            <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 6 }}>{formatTime(item.createdAt)}</Text>
          </Card>
        ))}
        {closedAlerts.length === 0 ? <Text style={{ color: COLORS.muted, fontSize: 12 }}>Chưa có cảnh báo nào được xác nhận.</Text> : null}
      </View>
    </ScreenScroll>
  );
}
