import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ActionButton, Card, COLORS, Pill, ScreenScroll, SectionTitle } from "../components/ui";
import { API_BASE_URL, DEVICE_ID, FARM_ID } from "../config";

const MASCOT_HAPPY = require("../../assets/mascot-happy.jpg");

function InfoRow({ label, value, selectable = false }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text selectable={selectable} style={styles.infoValue}>{value}</Text>
    </View>
  );
}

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
      {/* Backend Connection Card */}
      <View>
        <SectionTitle icon="🌐" title="Kết nối hệ thống" subtitle="Cấu hình API & định danh vườn" />
        <Card>
          <View style={styles.cardTop}>
            <Text style={styles.cardHeading}>Backend API</Text>
            <Pill label={connected ? "ĐÃ KẾT NỐI" : "NGẮT KẾT NỐI"} tone={connected ? "green" : "red"} dot />
          </View>
          <View style={styles.urlBox}>
            <Text selectable style={styles.urlText}>{API_BASE_URL}</Text>
          </View>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <View style={styles.divider} />
          <InfoRow label="Farm ID" value={FARM_ID} selectable />
          <InfoRow label="Device ID" value={DEVICE_ID} selectable />
          <InfoRow label="Chu kỳ cập nhật" value="5 giây" />
          <InfoRow label="Phiên bản Expo" value="SDK 57" />
        </Card>
      </View>

      {/* Firebase Cloud Messaging Card */}
      <View>
        <SectionTitle icon="🔔" title="Thông báo đẩy (FCM)" subtitle="Gửi cảnh báo kể cả khi tắt màn hình" />
        <Card>
          <View style={styles.cardTop}>
            <Text style={styles.cardHeading}>Trạng thái đăng ký</Text>
            <Pill
              label={remotePushReady ? "ĐÃ ĐĂNG KÝ" : registeringPush ? "ĐANG ĐĂNG KÝ" : "CHƯA ĐĂNG KÝ"}
              tone={remotePushReady ? "green" : "amber"}
              dot
            />
          </View>
          <Text style={styles.bodyText}>
            Bản Android Development Build dùng Firebase Cloud Messaging trực tiếp. Expo Go dùng local notification khi mở app.
          </Text>
          {pushRegistrationError ? (
            <View style={styles.errBox}>
              <Text selectable style={styles.errBoxText}>Lỗi đăng ký: {pushRegistrationError}</Text>
            </View>
          ) : null}
          <View style={{ marginTop: 14, gap: 9 }}>
            <ActionButton
              icon="🔑"
              label={registeringPush ? "Đang đăng ký FCM..." : remotePushReady ? "FCM đã sẵn sàng" : "Đăng ký / thử lại FCM"}
              onPress={onRegisterPush}
              disabled={!connected || registeringPush || remotePushReady}
              variant="secondary"
            />
            <ActionButton
              icon="💬"
              label="Thử thông báo cục bộ"
              onPress={onTestNotification}
              variant="sakura"
            />
            <ActionButton
              icon="🚀"
              label="Gửi thử Firebase Push"
              onPress={onTestRemoteNotification}
              disabled={!connected || !remotePushReady}
            />
          </View>
        </Card>
      </View>

      {/* Environment Badge */}
      <Card>
        <View style={styles.cardTop}>
          <Text style={styles.cardHeading}>Nguồn dữ liệu</Text>
          <Pill label={usingDemoData ? "MẪU / DEMO" : "ESP32 / LIVE"} tone={usingDemoData ? "amber" : "green"} dot />
        </View>
        <Text style={styles.bodyText}>
          Kéo màn hình xuống bất kỳ lúc nào để làm mới ngay dữ liệu cảm biến và thiết bị nhé!
        </Text>
      </Card>

      {/* Cute Footer */}
      <Card style={styles.footerCard}>
        <Image source={MASCOT_HAPPY} style={styles.footerMascot} resizeMode="cover" />
        <View style={{ flex: 1 }}>
          <Text style={styles.footerTitle}>Smart Farm · LTDD2 🌱</Text>
          <Text style={styles.footerSub}>Phiên bản 1.0 · Khu vườn nhỏ xinh kết nối IoT ESP32 & Firebase FCM.</Text>
        </View>
      </Card>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardHeading: {
    color: COLORS.text,
    fontWeight: "900",
    fontSize: 15
  },
  urlBox: {
    backgroundColor: COLORS.greenSoft,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.greenBorder
  },
  urlText: {
    color: COLORS.greenDark,
    fontSize: 12,
    fontWeight: "700"
  },
  errorText: {
    color: COLORS.red,
    fontSize: 11.5,
    marginTop: 8,
    fontWeight: "600"
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6
  },
  infoLabel: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600"
  },
  infoValue: {
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: "800"
  },
  bodyText: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 9,
    fontWeight: "500"
  },
  errBox: {
    backgroundColor: COLORS.redSoft,
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.redBorder
  },
  errBoxText: {
    color: COLORS.red,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: "600"
  },
  footerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFDF7",
    borderColor: COLORS.sakuraBorder
  },
  footerMascot: {
    width: 52,
    height: 52,
    borderRadius: 16
  },
  footerTitle: {
    color: COLORS.text,
    fontWeight: "900",
    fontSize: 14
  },
  footerSub: {
    color: COLORS.muted,
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 3
  }
});
