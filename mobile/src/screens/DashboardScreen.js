import React, { useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";
import {
  Card,
  COLORS,
  MetricCard,
  Pill,
  ScreenScroll,
  SectionTitle,
  cardShadow,
  formatClock
} from "../components/ui";

const HERO_IMAGE = require("../../assets/hero-farm.jpg");
const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");

function buildGardenMood(latest, openAlerts) {
  const temp = Number(latest.temperature ?? 0);
  const soil = Number(latest.soilMoisture ?? 0);
  if (latest.flameDetected) {
    return { label: "Cảnh báo lửa!", tone: "red", tip: "Kiểm tra cảm biến lửa & khu vực vườn ngay nhé!" };
  }
  if (temp >= 35) {
    return { label: "Trời hơi nóng nè", tone: "amber", tip: "Nhiệt độ đang cao, nên bật quạt thông gió để làm mát vườn." };
  }
  if (soil > 0 && soil < 30) {
    return { label: "Cây khát nước rồi!", tone: "amber", tip: "Độ ẩm đất dưới 30%, bạn có thể bật máy bơm tưới ngay bên dưới." };
  }
  if (openAlerts.length > 0) {
    return { label: `Có ${openAlerts.length} lưu ý`, tone: "sakura", tip: "Xem tab Cảnh báo để kiểm tra các thông báo mới nha." };
  }
  return { label: "Vườn đang êm lắm", tone: "green", tip: "Nhiệt độ và độ ẩm ổn định — các bé cây đang rất vui!" };
}

function QuickToggleTile({ icon, title, subtitle, value, pending, disabled, accent, softBg, borderColor, onChange }) {
  return (
    <View
      style={[
        styles.quickTile,
        cardShadow(value ? accent : "#6E5238", value ? 0.14 : 0.06),
        value && { backgroundColor: softBg, borderColor }
      ]}
    >
      <View style={styles.quickTileTop}>
        <View style={[styles.quickIconCircle, { backgroundColor: value ? "#FFFFFF" : softBg, borderColor }]}>
          <Text style={{ fontSize: 19 }}>{icon}</Text>
        </View>
        <Switch
          value={Boolean(value)}
          onValueChange={onChange}
          disabled={disabled}
          trackColor={{ false: "#E4DDD2", true: borderColor }}
          thumbColor={value ? accent : "#FFFFFF"}
        />
      </View>
      <Text style={styles.quickTileTitle}>{title}</Text>
      <Text style={[styles.quickTileSub, value && { color: accent }]}>
        {pending ? "Đang gửi lệnh..." : value ? "Đang hoạt động" : subtitle}
      </Text>
    </View>
  );
}

export default function DashboardScreen({
  overview,
  readings,
  alerts,
  connected,
  usingDemoData,
  refreshing,
  onRefresh,
  onNavigate,
  onControl
}) {
  const latest = overview?.latest || readings[0] || {};
  const device = overview?.devices?.[0] || null;
  const openAlerts = alerts.filter((item) => item.status === "open");
  const mood = buildGardenMood(latest, openAlerts);
  const [busyKey, setBusyKey] = useState("");

  const temp = Number(latest.temperature ?? 0);
  const hum = Math.round(latest.humidity ?? 0);
  const soil = Math.round(latest.soilMoisture ?? 0);

  async function quickToggle(key, nextValue) {
    if (!connected) {
      Alert.alert("Chưa kết nối Backend", "Hãy kết nối Backend để điều khiển thiết bị thật nhé!");
      return;
    }
    if (busyKey) return;
    setBusyKey(key);
    try {
      await onControl?.({ [key]: nextValue });
    } catch (error) {
      Alert.alert("Không gửi được lệnh", error.message);
    } finally {
      setBusyKey("");
    }
  }

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      {/* Hero Anime Banner */}
      <View style={[styles.heroCard, cardShadow(COLORS.green, 0.14)]}>
        <Image source={HERO_IMAGE} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroTopRow}>
          <Pill label={connected ? "KẾT NỐI TRỰC TIẾP" : "CHẾ ĐỘ DEMO"} tone={connected ? "green" : "amber"} dot />
          <Pill label={mood.label} tone={mood.tone} />
        </View>
        <View style={styles.heroBottomBar}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroEyebrow}>NHIỆT ĐỘ VƯỜN</Text>
            <View style={{ flexDirection: "row", alignItems: "baseline", gap: 3 }}>
              <Text style={styles.heroTemp}>{temp.toFixed(1)}</Text>
              <Text style={styles.heroUnit}>°C</Text>
            </View>
          </View>
          <View style={styles.heroStatsCol}>
            <View style={styles.heroMiniStat}>
              <Text style={styles.heroMiniLabel}>Thiết bị</Text>
              <Text style={styles.heroMiniValue}>{device?.online ? "🟢 Online" : "🟡 Offline"}</Text>
            </View>
            <View style={styles.heroMiniStat}>
              <Text style={styles.heroMiniLabel}>Cảnh báo</Text>
              <Text style={[styles.heroMiniValue, openAlerts.length > 0 && { color: COLORS.red }]}>
                {openAlerts.length > 0 ? `🔔 ${openAlerts.length} mới` : "✨ Bình yên"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Cute Mascot Tip Strip */}
      <Pressable
        onPress={() => onNavigate(openAlerts.length ? "alerts" : "sensors")}
        style={({ pressed }) => [styles.tipCard, cardShadow(), pressed && { opacity: 0.9 }]}
      >
        <Image source={MASCOT_HAPPY} style={styles.tipMascot} resizeMode="cover" />
        <View style={{ flex: 1 }}>
          <Text style={styles.tipTitle}>Gợi ý chăm vườn</Text>
          <Text style={styles.tipText}>{mood.tip}</Text>
        </View>
      </Pressable>

      {usingDemoData ? (
        <View style={styles.demoBanner}>
          <Text style={{ fontSize: 16 }}>🌼</Text>
          <Text style={styles.demoBannerText}>
            Đang hiển thị dữ liệu mẫu. Hãy chạy Backend & ESP32 để xem số thật nhé!
          </Text>
        </View>
      ) : null}

      {/* Quick Environment Metrics */}
      <View>
        <SectionTitle
          icon="🌿"
          title="Môi trường hiện tại"
          subtitle={"Cập nhật lúc " + formatClock(latest.recordedAt)}
          action="Biểu đồ"
          onAction={() => onNavigate("sensors")}
        />
        <View style={styles.grid}>
          <MetricCard
            icon="💧"
            label="Độ ẩm không khí"
            value={hum}
            unit="%"
            tone="blue"
            progress={hum}
            note={hum >= 75 ? "Không khí khá ẩm" : hum <= 40 ? "Không khí hơi khô" : "Dễ chịu"}
          />
          <MetricCard
            icon="🌱"
            label="Độ ẩm đất"
            value={soil}
            unit="%"
            tone={soil < 30 ? "amber" : "green"}
            progress={soil}
            note={soil < 30 ? "Nên tưới thêm nước" : soil > 75 ? "Đất rất ẩm" : "Đủ ẩm tốt"}
          />
          <MetricCard
            icon="🔥"
            label="Cảm biến lửa"
            value={latest.flameDetected ? "Có!" : "An toàn"}
            tone={latest.flameDetected ? "red" : "green"}
            note={latest.flameDetected ? "Kiểm tra ngay!" : "Không phát hiện tia lửa"}
          />
          <MetricCard
            icon="🦋"
            label="Chuyển động PIR"
            value={latest.motionDetected ? "Có" : "Yên tĩnh"}
            tone={latest.motionDetected ? "sakura" : "green"}
            note={latest.motionDetected ? "Vừa có người/vật qua" : "Chưa có chuyển động"}
          />
        </View>
      </View>

      {/* Quick Control Tiles directly on Dashboard */}
      <View>
        <SectionTitle
          icon="🎛️"
          title="Điều khiển nhanh"
          subtitle="Bật/tắt trực tiếp ngay tại đây"
          action="Chi tiết"
          onAction={() => onNavigate("devices")}
        />
        <View style={styles.grid}>
          <QuickToggleTile
            icon="🚿"
            title="Máy bơm tưới"
            subtitle="Đang nghỉ"
            value={device?.pumpOn}
            pending={busyKey === "pumpOn"}
            disabled={Boolean(busyKey)}
            accent={COLORS.blue}
            softBg={COLORS.blueSoft}
            borderColor={COLORS.blueBorder}
            onChange={(val) => quickToggle("pumpOn", val)}
          />
          <QuickToggleTile
            icon="🌀"
            title="Quạt thông gió"
            subtitle="Đang nghỉ"
            value={device?.fanOn}
            pending={busyKey === "fanOn"}
            disabled={Boolean(busyKey)}
            accent={COLORS.green}
            softBg={COLORS.greenSoft}
            borderColor={COLORS.greenBorder}
            onChange={(val) => quickToggle("fanOn", val)}
          />
        </View>
      </View>

      {/* Recent Alerts */}
      <View>
        <SectionTitle
          icon="🔔"
          title="Cảnh báo gần đây"
          action="Tất cả"
          onAction={() => onNavigate("alerts")}
        />
        {openAlerts.length === 0 ? (
          <Card style={styles.emptyAlertCard}>
            <Text style={{ fontSize: 22 }}>🍀</Text>
            <Text style={styles.emptyAlertText}>Không có cảnh báo đang mở — vườn xinh đang ổn lắm!</Text>
          </Card>
        ) : (
          openAlerts.slice(0, 3).map((item) => (
            <Card key={String(item._id || item.id)} style={styles.alertRow}>
              <View style={[
                styles.alertIconWrap,
                { backgroundColor: item.severity === "critical" ? COLORS.redSoft : COLORS.amberSoft }
              ]}>
                <Text style={{ fontSize: 20 }}>{item.severity === "critical" ? "🚨" : "⚠️"}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.alertTitle}>{item.title}</Text>
                <Text style={styles.alertMsg} numberOfLines={2}>{item.message}</Text>
              </View>
              <Pill label={item.severity === "critical" ? "Khẩn" : "Chú ý"} tone={item.severity === "critical" ? "red" : "amber"} />
            </Card>
          ))
        )}
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: COLORS.greenSoft,
    borderWidth: 2,
    borderColor: "#FFFFFF"
  },
  heroImage: {
    width: "100%",
    height: 196
  },
  heroTopRow: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8
  },
  heroBottomBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.border
  },
  heroEyebrow: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8
  },
  heroTemp: {
    color: COLORS.text,
    fontSize: 38,
    fontWeight: "900",
    lineHeight: 42
  },
  heroUnit: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: "900"
  },
  heroStatsCol: {
    gap: 6,
    alignItems: "flex-end"
  },
  heroMiniStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  heroMiniLabel: {
    color: COLORS.muted,
    fontSize: 10.5,
    fontWeight: "700"
  },
  heroMiniValue: {
    color: COLORS.text,
    fontSize: 11.5,
    fontWeight: "800"
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFDF7",
    borderRadius: 22,
    padding: 12,
    borderWidth: 1.5,
    borderColor: COLORS.greenBorder
  },
  tipMascot: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  tipTitle: {
    color: COLORS.greenDark,
    fontSize: 12.5,
    fontWeight: "900"
  },
  tipText: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
    fontWeight: "600"
  },
  demoBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.amberSoft,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.amberBorder
  },
  demoBannerText: {
    flex: 1,
    color: COLORS.amber,
    fontSize: 11.5,
    fontWeight: "700",
    lineHeight: 16
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10
  },
  quickTile: {
    width: "48.2%",
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 7
  },
  quickTileTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  quickIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1
  },
  quickTileTitle: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: "800",
    marginTop: 2
  },
  quickTileSub: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "700"
  },
  emptyAlertCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: COLORS.greenSoft,
    borderColor: COLORS.greenBorder
  },
  emptyAlertText: {
    flex: 1,
    color: COLORS.greenDark,
    fontSize: 12.5,
    fontWeight: "700"
  },
  alertRow: {
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 13
  },
  alertIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  alertTitle: {
    color: COLORS.text,
    fontWeight: "800",
    fontSize: 13
  },
  alertMsg: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15
  }
});
