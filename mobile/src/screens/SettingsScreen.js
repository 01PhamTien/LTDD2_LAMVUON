import React from "react";
import { Text, View } from "react-native";
import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle } from "../components/ui";
import { API_BASE_URL, DEVICE_ID, FARM_ID } from "../config";

export default function SettingsScreen({
  connected,
  usingDemoData,
  error,
  refreshing,
  remotePushReady,
  registeringPush,
  pushRegistrationError,
  onRefresh,
  onTestNotification,
  onTestRemoteNotification,
  onRegisterPush
}) {
  return (
    <ScreenScroll refreshing={refreshing} onRefresh={onRefresh}>
      <View>
        <SectionTitle title="Cấu hình hệ thống" subtitle="Thông tin kết nối ứng dụng" />
        <Card>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ color: COLORS.text, fontWeight: "800" }}>Backend API</Text>
            <Pill label={connected ? "ĐÃ KẾT NỐI" : "NGẮT KẾT NỐI"} tone={connected ? "green" : "red"} />
          </View>
          <Text selectable style={{ color: COLORS.green, fontSize: 12, marginTop: 10 }}>{API_BASE_URL}</Text>
          {error ? <Text style={{ color: COLORS.red, fontSize: 11, marginTop: 8 }}>{error}</Text> : null}
          <View style={{ height: 1, backgroundColor: COLORS.border, marginVertical: 14 }} />
          <Text style={{ color: COLORS.muted, fontSize: 11 }}>Farm ID</Text>
          <Text selectable style={{ color: COLORS.text, fontWeight: "700", marginTop: 3 }}>{FARM_ID}</Text>
          <Text style={{ color: COLORS.muted, fontSize: 11, marginTop: 12 }}>Device ID</Text>
          <Text selectable style={{ color: COLORS.text, fontWeight: "700", marginTop: 3 }}>{DEVICE_ID}</Text>
        </Card>
      </View>

      <Card>
        <Text style={{ color: COLORS.text, fontWeight: "900", fontSize: 16 }}>Môi trường chạy</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 13 }}>
          <Text style={{ color: COLORS.muted, fontSize: 12 }}>Dữ liệu</Text>
          <Pill label={usingDemoData ? "MẪU / DEMO" : "BACKEND THẬT"} tone={usingDemoData ? "amber" : "green"} />
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 13 }}>
          <Text style={{ color: COLORS.muted, fontSize: 12 }}>Ứng dụng</Text>
          <Text style={{ color: COLORS.text, fontWeight: "800", fontSize: 12 }}>Expo SDK 57</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 13 }}>
          <Text style={{ color: COLORS.muted, fontSize: 12 }}>Chu kỳ cập nhật</Text>
          <Text style={{ color: COLORS.text, fontWeight: "800", fontSize: 12 }}>5 giây</Text>
        </View>
      </Card>

      <Card>
        <Text style={{ color: COLORS.text, fontWeight: "900", fontSize: 16 }}>Firebase Cloud Messaging</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <Text style={{ color: COLORS.muted, fontSize: 12 }}>Đăng ký thiết bị</Text>
          <Pill label={remotePushReady ? "ĐÃ ĐĂNG KÝ" : registeringPush ? "ĐANG ĐĂNG KÝ" : "CHƯA ĐĂNG KÝ"} tone={remotePushReady ? "green" : "amber"} />
        </View>
        <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 19, marginTop: 8 }}>
          FCM cần Android Development Build, Firebase google-services.json và service account phía Backend. Expo Go chỉ dùng để thử local notification.
        </Text>
        {pushRegistrationError ? (
          <Text selectable style={{ color: COLORS.red, fontSize: 11, lineHeight: 17, marginTop: 8 }}>
            Lỗi đăng ký: {pushRegistrationError}
          </Text>
        ) : null}
        <View style={{ marginTop: 13, gap: 9 }}>
          <ActionButton
            label={registeringPush ? "Đang đăng ký FCM..." : "Đăng ký / thử lại FCM"}
            onPress={onRegisterPush}
            disabled={!connected || registeringPush || remotePushReady}
            variant="secondary"
          />
          <ActionButton label="Thử thông báo cục bộ" onPress={onTestNotification} variant="secondary" />
          <ActionButton label="Gửi thử Firebase Push" onPress={onTestRemoteNotification} disabled={!connected || !remotePushReady} />
        </View>
      </Card>

      <Card>
        <Text style={{ color: COLORS.text, fontWeight: "900", fontSize: 16 }}>Smart Farm</Text>
        <Text style={{ color: COLORS.muted, fontSize: 12, lineHeight: 19, marginTop: 7 }}>
          Ứng dụng giám sát nông trại thông minh. Mô phỏng cảm biến trước, thay thế bằng ESP32 thật sau khi phần cứng sẵn sàng.
        </Text>
      </Card>
    </ScreenScroll>
  );
}
