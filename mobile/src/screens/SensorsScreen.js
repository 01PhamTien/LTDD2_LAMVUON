import React from "react";
import { Text, View } from "react-native";
import { Card, COLORS, MetricCard, ScreenScroll, SectionTitle, formatTime } from "../components/ui";

export default function SensorsScreen({ readings, refreshing, onRefresh }) {
  const latest = readings[0] || {};
  const chartReadings = [...readings].sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt)).slice(-10);
  const maxTemperature = Math.max(50, ...chartReadings.map((item) => Number(item.temperature) || 0));

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle title="Thông số cảm biến" subtitle="Giá trị mới nhất từ thiết bị IoT" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 10 }}>
          <MetricCard icon="🌡️" label="Nhiệt độ" value={Number(latest.temperature ?? 0).toFixed(1)} unit="°C" />
          <MetricCard icon="💧" label="Độ ẩm không khí" value={Math.round(latest.humidity ?? 0)} unit="%" tone="blue" />
          <MetricCard icon="🌱" label="Độ ẩm đất" value={Math.round(latest.soilMoisture ?? 0)} unit="%" />
          <MetricCard icon="🔥" label="Phát hiện lửa" value={latest.flameDetected ? "Có" : "Không"} unit="" tone={latest.flameDetected ? "red" : "green"} />
          <MetricCard icon="🚶" label="Chuyển động" value={latest.motionDetected ? "Có" : "Không"} unit="" tone={latest.motionDetected ? "red" : "green"} />
        </View>
      </View>

      <View>
        <SectionTitle title="Biến động nhiệt độ" subtitle="10 lần ghi nhận gần nhất" />
        <Card>
          <View style={{ height: 150, flexDirection: "row", alignItems: "flex-end", gap: 7, paddingTop: 8 }}>
            {chartReadings.map((item, index) => {
              const height = Math.max(8, (Number(item.temperature || 0) / maxTemperature) * 112);
              return (
                <View key={String(item._id || index)} style={{ flex: 1, alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                  <Text style={{ color: COLORS.muted, fontSize: 9, marginBottom: 5 }}>{Number(item.temperature || 0).toFixed(0)}°</Text>
                  <View style={{ width: "100%", height, backgroundColor: index === chartReadings.length - 1 ? COLORS.green : "#9CC7A9", borderTopLeftRadius: 6, borderTopRightRadius: 6 }} />
                </View>
              );
            })}
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
            <Text style={{ color: COLORS.muted, fontSize: 10 }}>{chartReadings.length ? formatTime(chartReadings[0].recordedAt) : "--"}</Text>
            <Text style={{ color: COLORS.muted, fontSize: 10 }}>{chartReadings.length ? formatTime(chartReadings[chartReadings.length - 1].recordedAt) : "--"}</Text>
          </View>
        </Card>
      </View>

      <View>
        <SectionTitle title="Lịch sử ghi nhận" subtitle="Dữ liệu mới nhất được hiển thị trước" />
        {readings.slice(0, 12).map((item, index) => (
          <Card key={String(item._id || index)} style={{ marginBottom: 8, paddingVertical: 12 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={{ color: COLORS.text, fontWeight: "800", fontSize: 12 }}>{formatTime(item.recordedAt)}</Text>
              <Text style={{ color: COLORS.muted, fontSize: 10 }}>{item.source || "sensor"}</Text>
            </View>
            <Text style={{ color: COLORS.muted, fontSize: 12, marginTop: 7 }}>
              {Number(item.temperature || 0).toFixed(1)}°C · {Math.round(item.humidity || 0)}% không khí · {Math.round(item.soilMoisture || 0)}% đất · Lửa: {item.flameDetected ? "Có" : "Không"} · Chuyển động: {item.motionDetected ? "Có" : "Không"}
            </Text>
          </Card>
        ))}
        {readings.length === 0 ? <Card><Text style={{ color: COLORS.muted }}>Chưa có dữ liệu cảm biến.</Text></Card> : null}
      </View>
    </ScreenScroll>
  );
}
