import React, { useEffect, useState } from "react";
import { Alert, Switch, Text, View } from "react-native";
import { Card, COLORS, Pill, ScreenScroll, SectionTitle } from "../components/ui";

function DeviceControl({ icon, title, description, value, pending, onChange, disabled }) {
  return (
    <Card style={{ marginBottom: 10 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ width: 48, height: 48, borderRadius: 15, backgroundColor: COLORS.greenSoft, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ fontSize: 24 }}>{icon}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: COLORS.text, fontSize: 15, fontWeight: "800" }}>{title}</Text>
          <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 3 }}>{description}</Text>
        </View>
        <Switch
          value={Boolean(value)}
          onValueChange={onChange}
          disabled={disabled}
          trackColor={{ false: "#D9E0DA", true: "#8BC5A0" }}
          thumbColor={value ? COLORS.green : "#FFFFFF"}
        />
      </View>
      <View style={{ marginTop: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ color: COLORS.muted, fontSize: 11 }}>
          {pending ? "Đang chờ thiết bị xác nhận" : "Trạng thái đã xác nhận"}
        </Text>
        <Pill
          label={pending ? "ĐANG GỬI" : value ? "ĐANG BẬT" : "ĐANG TẮT"}
          tone={pending ? "amber" : value ? "green" : "gray"}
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
    if (pending[payload.pumpOn !== undefined ? "pumpOn" : "fanOn"] !== null) return;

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

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle title="Điều khiển thiết bị" subtitle="Gửi lệnh qua Backend và MQTT đến thiết bị IoT" />
        <Card style={{ backgroundColor: COLORS.greenDark, borderColor: COLORS.greenDark }}>
          <Text style={{ color: "#C7E2D0", fontSize: 11, fontWeight: "700" }}>THIẾT BỊ ĐANG CHỌN</Text>
          <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "900", marginTop: 6 }}>{device?.deviceId || "device_01"}</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
            <Text style={{ color: "#D6E9DC", fontSize: 12 }}>Nguồn: {device?.source || "chưa xác định"}</Text>
            <Pill label={device?.online ? "ONLINE" : "OFFLINE / DEMO"} tone={device?.online ? "green" : "amber"} />
          </View>
        </Card>
      </View>

      {usingDemoData ? (
        <View style={{ backgroundColor: COLORS.amberSoft, borderRadius: 13, padding: 12 }}>
          <Text style={{ color: COLORS.amber, fontSize: 12, fontWeight: "700" }}>Bạn đang xem thiết bị mẫu. Công tắc chỉ gửi lệnh khi Backend kết nối thành công.</Text>
        </View>
      ) : null}

      <View>
        <DeviceControl
          icon="🚿"
          title="Máy bơm tưới"
          description="Điều khiển đầu ra GPIO 26 / relay máy bơm"
          value={pumpPending ? pending.pumpOn : device?.pumpOn}
          pending={pumpPending}
          disabled={busy || pumpPending}
          onChange={(value) => changeControl({ pumpOn: value })}
        />
        <DeviceControl
          icon="🌀"
          title="Quạt thông gió"
          description="Điều khiển đầu ra GPIO 25 / relay quạt"
          value={fanPending ? pending.fanOn : device?.fanOn}
          pending={fanPending}
          disabled={busy || fanPending}
          onChange={(value) => changeControl({ fanOn: value })}
        />
      </View>

      <Card>
        <Text style={{ color: COLORS.text, fontWeight: "800" }}>Lưu ý an toàn</Text>
        <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 19, marginTop: 7 }}>
          Nguyên mẫu điều khiển tải DC 5V qua relay. Chỉ dùng nguồn DC đúng định mức; chưa chạy đồng thời bơm và quạt khi chưa xác nhận dòng khởi động và khả năng adapter. Cầu chì DC và đầu nối cách điện chắc chắn phải được bổ sung trước khi vận hành lâu dài. Không dùng mô hình này để đóng/ngắt điện lưới 220V.
        </Text>
      </Card>
    </ScreenScroll>
  );
}
