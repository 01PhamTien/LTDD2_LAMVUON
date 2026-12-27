import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card, COLORS, MetricCard, Pill, ScreenScroll, SectionTitle, formatClock, formatTime } from "../components/ui";

const METRICS = [
  { key: "temperature", label: "Nhiệt độ", icon: "🌡️", unit: "°C", color: COLORS.sakura, soft: "#F9B8CE", bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder, floorMax: 45 },
  { key: "humidity", label: "Ẩm KK", icon: "💧", unit: "%", color: COLORS.blue, soft: "#A7D4F5", bg: COLORS.blueSoft, border: COLORS.blueBorder, floorMax: 100 },
  { key: "soilMoisture", label: "Ẩm đất", icon: "🌱", unit: "%", color: COLORS.green, soft: "#9CD9B4", bg: COLORS.greenSoft, border: COLORS.greenBorder, floorMax: 100 }
];

export default function SensorsScreen({ readings, refreshing, onRefresh }) {
  const [selectedKey, setSelectedKey] = useState("temperature");
  const latest = readings[0] || {};
  const chartReadings = [...readings]
    .sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt))
    .slice(-10);

  const activeMetric = METRICS.find((m) => m.key === selectedKey) || METRICS[0];
  const values = chartReadings.map((item) => Number(item[activeMetric.key]) || 0);
  const maxChart = Math.max(activeMetric.floorMax, ...values);
  const minVal = values.length ? Math.min(...values) : 0;
  const maxVal = values.length ? Math.max(...values) : 0;
  const avgVal = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle icon="📊" title="Thông số cảm biến" subtitle="Dữ liệu mới nhất từ bé ESP32" />
        <View style={styles.grid}>
          <MetricCard
            icon="🌡️"
            label="Nhiệt độ"
            value={Number(latest.temperature ?? 0).toFixed(1)}
            unit="°C"
            tone={Number(latest.temperature ?? 0) >= 35 ? "amber" : "sakura"}
            progress={Number(latest.temperature ?? 0)}
            progressMax={50}
          />
          <MetricCard
            icon="💧"
            label="Độ ẩm không khí"
            value={Math.round(latest.humidity ?? 0)}
            unit="%"
            tone="blue"
            progress={Number(latest.humidity ?? 0)}
          />
          <MetricCard
            icon="🌱"
            label="Độ ẩm đất"
            value={Math.round(latest.soilMoisture ?? 0)}
            unit="%"
            tone={Number(latest.soilMoisture ?? 0) < 30 ? "amber" : "green"}
            progress={Number(latest.soilMoisture ?? 0)}
          />
          <MetricCard
            icon="🔥"
            label="Cảm biến lửa"
            value={latest.flameDetected ? "Có!" : "An toàn"}
            tone={latest.flameDetected ? "red" : "green"}
            note={latest.flameDetected ? "Phát hiện tia lửa" : "Không có tín hiệu"}
          />
          <MetricCard
            icon="🦋"
            label="Chuyển động PIR"
            value={latest.motionDetected ? "Có" : "Yên tĩnh"}
            tone={latest.motionDetected ? "sakura" : "green"}
            note={latest.motionDetected ? "Có chuyển động mới" : "Không gian yên ắng"}
          />
        </View>
      </View>

      {/* Interactive Chart Card */}
      <View>
        <SectionTitle icon="📈" title="Biểu đồ theo dõi" subtitle="10 lần ghi nhận gần nhất" />
        <Card>
          <View style={styles.chipRow}>
            {METRICS.map((m) => {
              const active = m.key === selectedKey;
              return (
                <Pressable
                  key={m.key}
                  onPress={() => setSelectedKey(m.key)}
                  style={[
                    styles.metricChip,
                    active && { backgroundColor: m.bg, borderColor: m.border }
                  ]}
                >
                  <Text style={{ fontSize: 12 }}>{m.icon}</Text>
                  <Text style={[styles.metricChipText, active && { color: m.color, fontWeight: "900" }]}>
                    {m.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.statsStrip}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Thấp nhất</Text>
              <Text style={[styles.statVal, { color: COLORS.blue }]}>{minVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Trung bình</Text>
              <Text style={[styles.statVal, { color: activeMetric.color }]}>{avgVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Cao nhất</Text>
              <Text style={[styles.statVal, { color: COLORS.amber }]}>{maxVal.toFixed(activeMetric.key === "temperature" ? 1 : 0)}{activeMetric.unit}</Text>
            </View>
          </View>

          {chartReadings.length === 0 ? (
            <View style={{ paddingVertical: 40, alignItems: "center" }}>
              <Text style={{ color: COLORS.muted, fontSize: 12 }}>Chưa có đủ dữ liệu vẽ biểu đồ.</Text>
            </View>
          ) : (
            <>
              <View style={styles.chartArea}>
                {chartReadings.map((item, index) => {
                  const rawVal = Number(item[activeMetric.key]) || 0;
                  const height = Math.max(10, (rawVal / maxChart) * 116);
                  const isLast = index === chartReadings.length - 1;
                  return (
                    <View key={String(item._id || index)} style={styles.barCol}>
                      <Text style={[styles.barLabel, isLast && { color: activeMetric.color, fontWeight: "900" }]}>
                        {rawVal.toFixed(0)}
                      </Text>
                      <View
                        style={[
                          styles.bar,
                          {
                            height,
                            backgroundColor: isLast ? activeMetric.color : activeMetric.soft
                          }
                        ]}
                      />
                    </View>
                  );
                })}
              </View>
              <View style={styles.chartAxis}>
                <Text style={styles.axisText}>{formatClock(chartReadings[0].recordedAt)}</Text>
                <Text style={styles.axisText}>{formatClock(chartReadings[chartReadings.length - 1].recordedAt)}</Text>
              </View>
            </>
          )}
        </Card>
      </View>

      {/* Clean History List */}
      <View>
        <SectionTitle icon="🕒" title="Lịch sử ghi nhận" subtitle="Mới nhất hiển thị trên cùng" />
        {readings.slice(0, 12).map((item, index) => (
          <Card key={String(item._id || index)} style={styles.historyCard}>
            <View style={styles.historyTop}>
              <Text style={styles.historyTime}>{formatTime(item.recordedAt)}</Text>
              <Pill label={String(item.source || "sensor").toUpperCase()} tone={item.source === "esp32" ? "green" : "gray"} />
            </View>
            <View style={styles.historyTags}>
              <Pill label={`🌡 ${Number(item.temperature || 0).toFixed(1)}°C`} tone="sakura" />
              <Pill label={`💧 ${Math.round(item.humidity || 0)}%`} tone="blue" />
              <Pill label={`🌱 ${Math.round(item.soilMoisture || 0)}%`} tone="green" />
              {item.flameDetected ? <Pill label="🔥 Lửa" tone="red" /> : null}
              {item.motionDetected ? <Pill label="🦋 Chuyển động" tone="amber" /> : null}
            </View>
          </Card>
        ))}
        {readings.length === 0 ? (
          <Card><Text style={{ color: COLORS.muted, fontSize: 12 }}>Chưa có dữ liệu cảm biến.</Text></Card>
        ) : null}
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14
  },
  metricChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  metricChipText: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: "700"
  },
  statsStrip: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 14,
    paddingVertical: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border
  },
  statLabel: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "700"
  },
  statVal: {
    fontSize: 14,
    fontWeight: "900",
    marginTop: 2
  },
  chartArea: {
    height: 146,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 7,
    paddingTop: 6
  },
  barCol: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%"
  },
  barLabel: {
    color: COLORS.muted,
    fontSize: 9.5,
    marginBottom: 4,
    fontWeight: "700"
  },
  bar: {
    width: "100%",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3
  },
  chartAxis: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border
  },
  axisText: {
    color: COLORS.muted,
    fontSize: 10.5,
    fontWeight: "600"
  },
  historyCard: {
    marginBottom: 9,
    padding: 13,
    gap: 9
  },
  historyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  historyTime: {
    color: COLORS.text,
    fontWeight: "800",
    fontSize: 12.5
  },
  historyTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  }
});
