import React from "react";
import { Pressable, RefreshControl, ScrollView, Text, View } from "react-native";

export const COLORS = {
  background: "#F4F7F1",
  surface: "#FFFFFF",
  green: "#216B49",
  greenDark: "#174C35",
  greenSoft: "#E4F1E8",
  text: "#1B2A21",
  muted: "#748178",
  border: "#E4EAE3",
  amber: "#A96612",
  amberSoft: "#FFF1D9",
  red: "#B83B35",
  redSoft: "#FCE8E6",
  blue: "#2D6E9E",
  blueSoft: "#E7F1F8"
};

export function Card({ children, style }) {
  return <View style={[{ backgroundColor: COLORS.surface, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: COLORS.border }, style]}>{children}</View>;
}

export function ScreenScroll({ children, refreshing, onRefresh }) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: 28, gap: 16 }}
      refreshControl={<RefreshControl refreshing={Boolean(refreshing)} onRefresh={onRefresh} tintColor={COLORS.green} />}
    >
      {children}
    </ScrollView>
  );
}

export function SectionTitle({ title, subtitle, action, onAction }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: COLORS.text, fontSize: 17, fontWeight: "800" }}>{title}</Text>
        {subtitle ? <Text style={{ color: COLORS.muted, fontSize: 12, marginTop: 3 }}>{subtitle}</Text> : null}
      </View>
      {action ? <Pressable onPress={onAction} hitSlop={8}><Text style={{ color: COLORS.green, fontSize: 12, fontWeight: "800" }}>{action}</Text></Pressable> : null}
    </View>
  );
}

export function Pill({ label, tone = "green" }) {
  const tones = {
    green: { backgroundColor: COLORS.greenSoft, color: COLORS.green },
    amber: { backgroundColor: COLORS.amberSoft, color: COLORS.amber },
    red: { backgroundColor: COLORS.redSoft, color: COLORS.red },
    blue: { backgroundColor: COLORS.blueSoft, color: COLORS.blue },
    gray: { backgroundColor: "#EEF1EE", color: COLORS.muted }
  };
  const selected = tones[tone] || tones.gray;
  return (
    <View style={{ alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: selected.backgroundColor }}>
      <Text style={{ color: selected.color, fontSize: 11, fontWeight: "800" }}>{label}</Text>
    </View>
  );
}

export function MetricCard({ icon, label, value, unit, tone = "green", note }) {
  const accent = tone === "amber" ? COLORS.amber : tone === "red" ? COLORS.red : tone === "blue" ? COLORS.blue : COLORS.green;
  return (
    <View style={{ width: "48.2%", backgroundColor: COLORS.surface, borderRadius: 18, padding: 14, borderWidth: 1, borderColor: COLORS.border, gap: 7 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
        <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: accent }} />
      </View>
      <Text style={{ color: COLORS.muted, fontSize: 12, fontWeight: "600" }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}>
        <Text style={{ color: COLORS.text, fontSize: 25, fontWeight: "900" }}>{value}</Text>
        <Text style={{ color: COLORS.muted, fontSize: 12 }}>{unit}</Text>
      </View>
      {note ? <Text style={{ color: COLORS.muted, fontSize: 10 }}>{note}</Text> : null}
    </View>
  );
}

export function ActionButton({ label, onPress, variant = "primary", disabled = false }) {
  const primary = variant === "primary";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? "#C8D2CA" : primary ? COLORS.green : COLORS.greenSoft,
        borderRadius: 13,
        paddingHorizontal: 15,
        paddingVertical: 11,
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Text style={{ color: primary ? "#FFFFFF" : COLORS.greenDark, fontWeight: "800", fontSize: 12 }}>{label}</Text>
    </Pressable>
  );
}

export function formatTime(value) {
  if (!value) return "--:--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
}
