import React, { useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle, cardShadow, formatTime } from "../components/ui";

const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");
const MASCOT_ALERT = require("../../assets/mascot-alert.jpg");

const FILTERS = [
  { key: "open", label: "Chưa xử lý" },
  { key: "closed", label: "Đã xử lý" },
  { key: "all", label: "Tất cả" }
];

function severityTone(severity) {
  if (severity === "critical") return "red";
  if (severity === "info") return "blue";
  return "amber";
}

export default function AlertsScreen({ alerts, connected, refreshing, onRefresh, onAcknowledge }) {
  const [busyId, setBusyId] = useState("");
  const [busyAll, setBusyAll] = useState(false);
  const [filter, setFilter] = useState("open");

  const openAlerts = alerts.filter((item) => item.status === "open");
  const closedAlerts = alerts.filter((item) => item.status !== "open");
  const visible = filter === "open" ? openAlerts : filter === "closed" ? closedAlerts : alerts;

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

  async function acknowledgeAll() {
    if (!connected || openAlerts.length === 0) return;
    setBusyAll(true);
    try {
      for (const item of openAlerts) {
        await onAcknowledge(item._id);
      }
    } catch (error) {
      Alert.alert("Không thể cập nhật hết", error.message);
    } finally {
      setBusyAll(false);
    }
  }

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      {/* Mascot Status Hero */}
      <View
        style={[
          styles.heroCard,
          cardShadow(openAlerts.length ? COLORS.amber : COLORS.green, 0.12),
          {
            backgroundColor: openAlerts.length ? COLORS.amberSoft : COLORS.greenSoft,
            borderColor: openAlerts.length ? COLORS.amberBorder : COLORS.greenBorder
          }
        ]}
      >
        <Image
          source={openAlerts.length ? MASCOT_ALERT : MASCOT_HAPPY}
          style={styles.mascotImg}
          resizeMode="cover"
        />
        <View style={{ flex: 1 }}>
          <Text style={[styles.heroCount, { color: openAlerts.length ? COLORS.amber : COLORS.greenDark }]}>
            {openAlerts.length ? `${openAlerts.length} cảnh báo` : "Bình yên lắm!"}
          </Text>
          <Text style={[styles.heroDesc, { color: openAlerts.length ? "#8F5A12" : COLORS.green }]}>
            {openAlerts.length
              ? "Bé mầm báo có việc cần bạn ghé xem nè!"
              : "Không có sự cố nào — khu vườn đang rất an toàn."}
          </Text>
        </View>
      </View>

      {/* Filter Pills */}
      <View style={styles.filterRow}>
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const count = f.key === "open" ? openAlerts.length : f.key === "closed" ? closedAlerts.length : alerts.length;
          return (
            <Pressable
              key={f.key}
              onPress={() => setFilter(f.key)}
              style={[
                styles.filterChip,
                active && { backgroundColor: COLORS.green, borderColor: COLORS.green }
              ]}
            >
              <Text style={[styles.filterText, active && { color: "#FFFFFF" }]}>
                {f.label} ({count})
              </Text>
            </Pressable>
          );
        })}
      </View>

      {filter === "open" && openAlerts.length > 1 ? (
        <ActionButton
          icon="✨"
          label={busyAll ? "Đang xử lý tất cả..." : `Đánh dấu tất cả đã xử lý (${openAlerts.length})`}
          variant="secondary"
          disabled={busyAll || !connected}
          onPress={acknowledgeAll}
        />
      ) : null}

      <View>
        <SectionTitle
          icon={filter === "closed" ? "✅" : "🔔"}
          title={filter === "open" ? "Cần xử lý" : filter === "closed" ? "Đã xác nhận" : "Tất cả cảnh báo"}
        />
        {visible.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={{ fontSize: 22 }}>{filter === "open" ? "🌸" : "📭"}</Text>
            <Text style={styles.emptyText}>
              {filter === "open" ? "Không còn cảnh báo nào chưa xử lý!" : "Chưa có mục nào trong danh sách này."}
            </Text>
          </Card>
        ) : (
          visible.slice(0, 20).map((item) => {
            const isOpen = item.status === "open";
            return (
              <Card
                key={String(item._id || item.id)}
                style={[
                  styles.alertCard,
                  isOpen && item.severity === "critical" && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }
                ]}
              >
                <View style={styles.alertTop}>
                  <Pill
                    label={isOpen ? (item.severity === "critical" ? "KHẨN CẤP" : "CẦN CHÚ Ý") : "ĐÃ XỬ LÝ"}
                    tone={isOpen ? severityTone(item.severity) : "green"}
                    dot
                  />
                  <Text style={styles.alertTime}>{formatTime(item.createdAt)}</Text>
                </View>
                <Text style={styles.alertTitle}>{item.title}</Text>
                {item.message ? <Text style={styles.alertMsg}>{item.message}</Text> : null}
                {isOpen ? (
                  <ActionButton
                    icon="✓"
                    label={busyId === String(item._id) ? "ĐANG CẬP NHẬT..." : "Đánh dấu đã xử lý"}
                    onPress={() => acknowledge(item)}
                    disabled={Boolean(busyId) || busyAll || !connected}
                  />
                ) : null}
              </Card>
            );
          })
        )}
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 26,
    borderWidth: 1.5
  },
  mascotImg: {
    width: 82,
    height: 82,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "#FFFFFF"
  },
  heroCount: {
    fontSize: 22,
    fontWeight: "900"
  },
  heroDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
    fontWeight: "600"
  },
  filterRow: {
    flexDirection: "row",
    gap: 8
  },
  filterChip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  filterText: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  emptyCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: COLORS.surfaceWarm
  },
  emptyText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: "700"
  },
  alertCard: {
    marginBottom: 10,
    gap: 9
  },
  alertTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  alertTime: {
    color: COLORS.muted,
    fontSize: 10.5,
    fontWeight: "600"
  },
  alertTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "900"
  },
  alertMsg: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "500"
  }
});
