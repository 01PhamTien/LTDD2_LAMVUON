import React from "react";
import { Text, View } from "react-native";
import { Card, COLORS, MetricCard, Pill, ScreenScroll, SectionTitle, formatTime } from "../components/ui";

export default function DashboardScreen({ overview, readings, alerts, connected, usingDemoData, refreshing, onRefresh, onNavigate }) {
  const latest = overview?.latest || readings[0] || {};
  const device = overview?.devices?.[0] || null;
  const openAlerts = alerts.filter((item) => item.status === "open");

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <Card style={{ backgroundColor: COLORS.greenDark, borderColor: COLORS.greenDark, padding: 20 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ color: "#B9DCC5", fontSize: 11, fontWeight: "800", letterSpacing: 1 }}>TỔNG QUAN NÔNG TRẠI</Text>
          <Pill label={connected ? "ĐANG KẾT NỐI" : "CHẾ ĐỘ DEMO"} tone={connected ? "green" : "amber"} />
        </View>
        <Text style={{ color: "#FFFFFF", fontSize: 25, fontWeight: "900", marginTop: 18 }}>Vườn thông minh</Text>
        <Text style={{ color: "#D3E7D9", fontSize: 12, marginTop: 5 }}>Giám sát môi trường và thiết bị theo thời gian</Text>
        <View style={{ flexDirection: "row", alignItems: "flex-end", marginTop: 22 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 48, fontWeight: "900" }}>{Number(latest.temperature ?? 0).toFixed(1)}</Text>
          <Text style={{ color: "#D3E7D9", fontSize: 19, marginBottom: 8, marginLeft: 5 }}>°C</Text>
          <View style={{ flex: 1 }} />
          <Text style={{ color: "#D3E7D9", fontSize: 11, marginBottom: 10 }}>Nhiệt độ hiện tại</Text>
        </View>
        <View style={{ height: 1, backgroundColor: "#47775C", marginVertical: 15 }} />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View>
            <Text style={{ color: "#B9DCC5", fontSize: 11 }}>Thiết bị</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "800", marginTop: 3 }}>{device?.online ? "1 đang hoạt động" : "Chưa kết nối"}</Text>
          </View>
          <View>
            <Text style={{ color: "#B9DCC5", fontSize: 11 }}>Cảnh báo chưa xử lý</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "800", marginTop: 3 }}>{openAlerts.length} cảnh báo</Text>
          </View>
        </View>
      </Card>

      {usingDemoData ? (
        <View style={{ backgroundColor: COLORS.amberSoft, padding: 12, borderRadius: 13 }}>
          <Text style={{ color: COLORS.amber, fontSize: 12, fontWeight: "700" }}>Đang hiển thị dữ liệu mẫu. Hãy chạy Backend và Simulator để xem dữ liệu trực tiếp.</Text>
        </View>
      ) : null}

      <View>
        <SectionTitle title="Môi trường" subtitle={"Cập nhật lúc " + formatTime(latest.recordedAt)} action="Chi tiết" onAction={() => onNavigate("sensors")} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 10 }}>
          <MetricCard icon="💧" label="Độ ẩm không khí" value={Math.round(latest.humidity ?? 0)} unit="%" tone="blue" />
          <MetricCard icon="🌱" label="Độ ẩm đất" value={Math.round(latest.soilMoisture ?? 0)} unit="%" tone="green" />
          <MetricCard icon="🔥" label="Tín hiệu lửa" value={latest.flameDetected ? "Có" : "Không"} unit="" tone={latest.flameDetected ? "red" : "green"} />
          <MetricCard icon="🚶" label="Chuyển động" value={latest.motionDetected ? "Có" : "Không"} unit="" tone={latest.motionDetected ? "red" : "green"} />
        </View>
      </View>

      <View>
        <SectionTitle title="Thiết bị điều khiển" action="Mở điều khiển" onAction={() => onNavigate("devices")} />
        <Card>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Text style={{ fontSize: 25 }}>🚿</Text>
              <View>
                <Text style={{ color: COLORS.text, fontWeight: "800" }}>Máy bơm tưới</Text>
                <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>{device?.pumpOn ? "Đang bật" : "Đang tắt"}</Text>
              </View>
            </View>
            <Pill label={device?.pumpOn ? "ON" : "OFF"} tone={device?.pumpOn ? "green" : "gray"} />
          </View>
          <View style={{ height: 1, backgroundColor: COLORS.border, marginVertical: 13 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Text style={{ fontSize: 25 }}>🌀</Text>
              <View>
                <Text style={{ color: COLORS.text, fontWeight: "800" }}>Quạt thông gió</Text>
                <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 2 }}>{device?.fanOn ? "Đang bật" : "Đang tắt"}</Text>
              </View>
            </View>
            <Pill label={device?.fanOn ? "ON" : "OFF"} tone={device?.fanOn ? "green" : "gray"} />
          </View>
        </Card>
      </View>

      <View>
        <SectionTitle title="Cảnh báo gần đây" action="Xem tất cả" onAction={() => onNavigate("alerts")} />
        {openAlerts.length === 0 ? (
          <Card><Text style={{ color: COLORS.muted, fontSize: 13 }}>Chưa có cảnh báo đang mở.</Text></Card>
        ) : openAlerts.slice(0, 3).map((item) => (
          <Card key={String(item._id || item.id)} style={{ marginBottom: 8, flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ fontSize: 22 }}>{item.severity === "critical" ? "🚨" : "⚠️"}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.text, fontWeight: "800" }}>{item.title}</Text>
              <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 3 }} numberOfLines={2}>{item.message}</Text>
            </View>
            <Pill label={item.severity === "critical" ? "Khẩn cấp" : "Chú ý"} tone={item.severity === "critical" ? "red" : "amber"} />
          </Card>
        ))}
      </View>
    </ScreenScroll>
  );
}
