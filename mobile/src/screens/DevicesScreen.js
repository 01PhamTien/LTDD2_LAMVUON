import React, { useState } from "react";
import { Alert, Switch, Text, View } from "react-native";
import { Card, COLORS, Pill, ScreenScroll, SectionTitle } from "../components/ui";

function DeviceControl({ icon, title, description, value, onChange, disabled }) {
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
        <Text style={{ color: COLORS.muted, fontSize: 11 }}>Trạng thái hiện tại</Text>
        <Pill label={value ? "ĐANG BẬT" : "ĐANG TẮT"} tone={value ? "green" : "gray"} />
      </View>
    </Card>
  );
}

export default function DevicesScreen({ device, connected, usingDemoData, refreshing, onRefresh, onControl }) {
  const [busy, setBusy] = useState(false);

  async function changeControl(payload) {
    if (!connected) {
      Alert.alert("Chưa kết nối Backend", "Hãy chạy Backend và Simulator trước khi điều khiển thiết bị.");
      return;
    }
    setBusy(true);
    try {
      await onControl(payload);
    } catch (error) {
      Alert.alert("Không thể điều khiển", error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle title="Điều khiển thiết bị" subtitle="Gửi lệnh qua Backend và MQTT đến ESP32" />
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
          description="Điều khiển đầu ra GPIO 25 / relay máy bơm"
          value={device?.pumpOn}
          disabled={busy}
          onChange={(value) => changeControl({ pumpOn: value })}
        />
        <DeviceControl
          icon="🌀"
          title="Quạt thông gió"
          description="Điều khiển đầu ra GPIO 26 / relay quạt"
          value={device?.fanOn}
          disabled={busy}
          onChange={(value) => changeControl({ fanOn: value })}
        />
      </View>

      <Card>
        <Text style={{ color: COLORS.text, fontWeight: "800" }}>Lưu ý an toàn</Text>
        <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 19, marginTop: 7 }}>
          Bản hiện tại chỉ điều khiển LED mô phỏng hoặc relay thử nghiệm. Không nối trực tiếp tải điện áp cao khi chưa có mạch cách ly, nguồn và bảo vệ phù hợp.
        </Text>
      </Card>
    </ScreenScroll>
  );
}
