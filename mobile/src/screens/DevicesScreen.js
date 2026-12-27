import React, { useEffect, useState } from "react";
import { Alert, Image, StyleSheet, Switch, Text, View } from "react-native";
import {
  ActionButton,
  Card,
  COLORS,
  Pill,
  ScreenScroll,
  SectionTitle,
  cardShadow
} from "../components/ui";

const DEVICE_BANNER = require("../../assets/device-garden.jpg");

function DeviceControl({ icon, title, gpio, description, value, pending, onChange, disabled, accent, softBg, borderColor }) {
  return (
    <Card
      style={[
        styles.controlCard,
        value && { backgroundColor: softBg, borderColor }
      ]}
    >
      <View style={styles.controlTop}>
        <View style={[styles.controlIconBox, { backgroundColor: value ? "#FFFFFF" : softBg, borderColor }]}>
          <Text style={{ fontSize: 27 }}>{icon}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Text style={styles.controlTitle}>{title}</Text>
            <Pill label={gpio} tone="gray" />
          </View>
          <Text style={styles.controlDesc}>{description}</Text>
        </View>
        <Switch
          value={Boolean(value)}
          onValueChange={onChange}
          disabled={disabled}
          trackColor={{ false: "#E4DDD2", true: borderColor }}
          thumbColor={value ? accent : "#FFFFFF"}
        />
      </View>
      <View style={[styles.controlFooter, { borderTopColor: value ? borderColor : COLORS.border }]}>
        <Text style={styles.controlStatusNote}>
          {pending ? "⏳ Đang chờ ESP32 xác nhận..." : value ? "✨ Thiết bị đang hoạt động" : "💤 Đã xác nhận tắt"}
        </Text>
        <Pill
          label={pending ? "ĐANG GỬI" : value ? "ĐANG BẬT" : "ĐANG TẮT"}
          tone={pending ? "amber" : value ? "green" : "gray"}
          dot
        />
      </View>
    </Card>
  );
}

export default function DevicesScreen({ device, connected, usingDemoData, refreshing, onRefresh, onControl }) {
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState({ pumpOn: null, fanOn: null });

  useEffect(() => {
    setPending((current) => {
      const next = { ...current };
      if (current.pumpOn !== null && device?.pumpOn === current.pumpOn) next.pumpOn = null;
      if (current.fanOn !== null && device?.fanOn === current.fanOn) next.fanOn = null;
      return next.pumpOn === current.pumpOn && next.fanOn === current.fanOn ? current : next;
    });
  }, [device?.pumpOn, device?.fanOn]);

  useEffect(() => {
    if (pending.pumpOn === null && pending.fanOn === null) return undefined;
    const timer = setTimeout(() => setPending({ pumpOn: null, fanOn: null }), 10000);
    return () => clearTimeout(timer);
  }, [pending.pumpOn, pending.fanOn]);

  async function changeControl(payload) {
    if (!connected) {
      Alert.alert("Chưa kết nối Backend", "Kiểm tra Backend, địa chỉ API và kết nối mạng trước khi gửi lệnh.");
      return;
    }
    setPending((current) => ({ ...current, ...payload }));
    setBusy(true);
    try {
      await onControl(payload);
    } catch (error) {
      setPending((current) => ({
        ...current,
        ...(payload.pumpOn !== undefined ? { pumpOn: null } : {}),
        ...(payload.fanOn !== undefined ? { fanOn: null } : {})
      }));
      Alert.alert("Không thể điều khiển", error.message);
    } finally {
      setBusy(false);
    }
  }

  const pumpPending = pending.pumpOn !== null;
  const fanPending = pending.fanOn !== null;
  const anyOn = Boolean(device?.pumpOn || device?.fanOn);

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      {/* Cute Illustrated Device Header */}
      <View style={[styles.bannerCard, cardShadow(COLORS.blue, 0.12)]}>
        <Image source={DEVICE_BANNER} style={styles.bannerImage} resizeMode="cover" />
        <View style={styles.bannerInfo}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerEyebrow}>THIẾT BỊ ĐANG CHỌN</Text>
            <Text style={styles.bannerTitle}>{device?.deviceId || "device_01"}</Text>
            <Text style={styles.bannerSub}>Nguồn: {device?.source || "chưa xác định"}</Text>
          </View>
          <Pill label={device?.online ? "ONLINE" : "OFFLINE"} tone={device?.online ? "green" : "amber"} dot />
        </View>
      </View>

      {usingDemoData ? (
        <View style={styles.demoBox}>
          <Text style={{ fontSize: 15 }}>🌼</Text>
          <Text style={styles.demoText}>
            Bạn đang xem thiết bị mẫu. Công tắc chỉ gửi lệnh khi Backend đã kết nối.
          </Text>
        </View>
      ) : null}

      <View>
        <SectionTitle icon="🎛️" title="Điều khiển thiết bị" subtitle="Gửi lệnh 2 chiều qua MQTT" />
        <DeviceControl
          icon="🚿"
          title="Máy bơm tưới"
          gpio="GPIO 26"
          description="Cấp nước cho chậu cây qua relay"
          value={pumpPending ? pending.pumpOn : device?.pumpOn}
          pending={pumpPending}
          disabled={busy || pumpPending}
          accent={COLORS.blue}
          softBg={COLORS.blueSoft}
          borderColor={COLORS.blueBorder}
          onChange={(value) => changeControl({ pumpOn: value })}
        />
        <DeviceControl
          icon="🌀"
          title="Quạt thông gió"
          gpio="GPIO 25"
          description="Làm mát & lưu thông khí trong vườn"
          value={fanPending ? pending.fanOn : device?.fanOn}
          pending={fanPending}
          disabled={busy || fanPending}
          accent={COLORS.green}
          softBg={COLORS.greenSoft}
          borderColor={COLORS.greenBorder}
          onChange={(value) => changeControl({ fanOn: value })}
        />

        <View style={styles.quickRow}>
          <ActionButton
            icon="🛑"
            label="Tắt tất cả"
            variant="danger"
            disabled={!connected || busy || !anyOn}
            onPress={() => changeControl({ pumpOn: false, fanOn: false })}
            style={{ flex: 1 }}
          />
          <ActionButton
            icon="🔄"
            label="Cập nhật"
            variant="secondary"
            disabled={refreshing}
            onPress={onRefresh}
            style={{ flex: 1 }}
          />
        </View>
      </View>

      <Card style={styles.safetyCard}>
        <Text style={styles.safetyTitle}>🛡️ Lưu ý an toàn điện</Text>
        <Text style={styles.safetyText}>
          Nguyên mẫu điều khiển tải DC 5V qua relay. Không bật đồng thời bơm và quạt khi chưa xác nhận dòng khởi động so với adapter 5V–2A; bổ sung cầu chì DC và bọc cách điện trước khi vận hành lâu dài. Không dùng cho điện lưới 220V.
        </Text>
      </Card>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  bannerCard: {
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#FFFFFF"
  },
  bannerImage: {
    width: "100%",
    height: 158
  },
  bannerInfo: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderTopWidth: 1.5,
    borderTopColor: COLORS.border
  },
  bannerEyebrow: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.7
  },
  bannerTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 2
  },
  bannerSub: {
    color: COLORS.muted,
    fontSize: 11.5,
    marginTop: 2,
    fontWeight: "600"
  },
  demoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.amberSoft,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.amberBorder
  },
  demoText: {
    flex: 1,
    color: COLORS.amber,
    fontSize: 11.5,
    fontWeight: "700"
  },
  controlCard: {
    marginBottom: 11
  },
  controlTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12
  },
  controlIconBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5
  },
  controlTitle: {
    color: COLORS.text,
    fontSize: 15.5,
    fontWeight: "900"
  },
  controlDesc: {
    color: COLORS.muted,
    fontSize: 11.5,
    marginTop: 4,
    fontWeight: "600"
  },
  controlFooter: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  controlStatusNote: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: "700"
  },
  quickRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 2
  },
  safetyCard: {
    backgroundColor: COLORS.amberSoft,
    borderColor: COLORS.amberBorder
  },
  safetyTitle: {
    color: COLORS.amber,
    fontWeight: "900",
    fontSize: 13.5
  },
  safetyText: {
    color: "#7C5214",
    fontSize: 11.5,
    lineHeight: 18,
    marginTop: 6,
    fontWeight: "600"
  }
});
