import React from "react";
import { Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

export const COLORS = {
  background: "#FFF9F0",
  backgroundAlt: "#F5FBF5",
  surface: "#FFFFFF",
  surfaceWarm: "#FFFDF9",
  green: "#2F855A",
  greenDark: "#1E5C3E",
  greenMid: "#62B686",
  greenSoft: "#E3F5EA",
  greenBorder: "#CBEAD6",
  text: "#2E241E",
  muted: "#87776C",
  border: "#F0E6D6",
  amber: "#C47A16",
  amberSoft: "#FFF3DC",
  amberBorder: "#F7DEB0",
  red: "#CF4343",
  redSoft: "#FFEAEA",
  redBorder: "#F8CACA",
  blue: "#2B7BB9",
  blueSoft: "#E6F3FC",
  blueBorder: "#C5E2F6",
  sakura: "#D95686",
  sakuraSoft: "#FFEBF2",
  sakuraBorder: "#F9CADA",
  graySoft: "#F3EEE7"
};

export function cardShadow(color = "#6E5238", opacity = 0.08) {
  return Platform.select({
    ios: {
      shadowColor: color,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: opacity,
      shadowRadius: 12
    },
    android: {
      elevation: 3
    },
    default: {}
  });
}

export function Card({ children, style }) {
  return (
    <View
      style={[
        styles.card,
        cardShadow(),
        style
      ]}
    >
      {children}
    </View>
  );
}

export function ScreenScroll({ children, refreshing, onRefresh }) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={Boolean(refreshing)}
          onRefresh={onRefresh}
          tintColor={COLORS.green}
          colors={[COLORS.green]}
        />
      }
    >
      {children}
    </ScrollView>
  );
}

export function SectionTitle({ title, subtitle, icon, action, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          {icon ? <Text style={{ fontSize: 16 }}>{icon}</Text> : null}
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      {action ? (
        <Pressable
          onPress={onAction}
          hitSlop={10}
          style={({ pressed }) => [styles.sectionActionBtn, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.sectionActionText}>{action} ›</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Pill({ label, tone = "green", dot = false, style }) {
  const tones = {
    green: { bg: COLORS.greenSoft, color: COLORS.green, border: COLORS.greenBorder },
    amber: { bg: COLORS.amberSoft, color: COLORS.amber, border: COLORS.amberBorder },
    red: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder },
    blue: { bg: COLORS.blueSoft, color: COLORS.blue, border: COLORS.blueBorder },
    sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },
    gray: { bg: COLORS.graySoft, color: COLORS.muted, border: COLORS.border }
  };
  const selected = tones[tone] || tones.gray;
  return (
    <View
      style={[
        styles.pill,
        { backgroundColor: selected.bg, borderColor: selected.border },
        style
      ]}
    >
      {dot ? <View style={[styles.pillDot, { backgroundColor: selected.color }]} /> : null}
      <Text style={[styles.pillText, { color: selected.color }]}>{label}</Text>
    </View>
  );
}

export function ProgressBar({ value = 0, max = 100, color = COLORS.green, trackColor = COLORS.greenSoft, height = 7 }) {
  const pct = Math.max(0, Math.min(100, (Number(value) / (max || 100)) * 100));
  return (
    <View style={{ width: "100%", height, borderRadius: 999, backgroundColor: trackColor, overflow: "hidden" }}>
      <View style={{ width: `${pct}%`, height: "100%", borderRadius: 999, backgroundColor: color }} />
    </View>
  );
}

export function MetricCard({ icon, label, value, unit, tone = "green", note, progress, progressMax = 100 }) {
  const palette = {
    green: { accent: COLORS.green, bg: COLORS.greenSoft, border: COLORS.greenBorder },
    amber: { accent: COLORS.amber, bg: COLORS.amberSoft, border: COLORS.amberBorder },
    red: { accent: COLORS.red, bg: COLORS.redSoft, border: COLORS.redBorder },
    blue: { accent: COLORS.blue, bg: COLORS.blueSoft, border: COLORS.blueBorder },
    sakura: { accent: COLORS.sakura, bg: COLORS.sakuraSoft, border: COLORS.sakuraBorder }
  };
  const chosen = palette[tone] || palette.green;
  const isAlert = tone === "red";

  return (
    <View
      style={[
        styles.metricCard,
        cardShadow(chosen.accent, 0.08),
        isAlert && { borderColor: COLORS.redBorder, backgroundColor: "#FFF9F9" }
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={[styles.metricIconWrap, { backgroundColor: chosen.bg, borderColor: chosen.border }]}>
          <Text style={{ fontSize: 18 }}>{icon}</Text>
        </View>
        <View style={[styles.metricDot, { backgroundColor: chosen.accent }]} />
      </View>

      <Text style={styles.metricLabel}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}>
        <Text style={[styles.metricValue, isAlert && { color: COLORS.red }]}>{value}</Text>
        {unit ? <Text style={styles.metricUnit}>{unit}</Text> : null}
      </View>

      {progress !== undefined ? (
        <View style={{ marginTop: 2 }}>
          <ProgressBar value={progress} max={progressMax} color={chosen.accent} trackColor={chosen.bg} height={6} />
        </View>
      ) : null}

      {note ? <Text style={[styles.metricNote, isAlert && { color: COLORS.red }]}>{note}</Text> : null}
    </View>
  );
}

export function ActionButton({ label, onPress, variant = "primary", disabled = false, icon, style }) {
  const variants = {
    primary: { bg: COLORS.green, color: "#FFFFFF", border: COLORS.green },
    secondary: { bg: COLORS.greenSoft, color: COLORS.greenDark, border: COLORS.greenBorder },
    sakura: { bg: COLORS.sakuraSoft, color: COLORS.sakura, border: COLORS.sakuraBorder },
    danger: { bg: COLORS.redSoft, color: COLORS.red, border: COLORS.redBorder }
  };
  const chosen = variants[variant] || variants.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.actionBtn,
        {
          backgroundColor: disabled ? "#EAE4DA" : chosen.bg,
          borderColor: disabled ? "#DFD8CC" : chosen.border
        },
        pressed && !disabled && { transform: [{ scale: 0.98 }], opacity: 0.9 },
        style
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6 }}>
        {icon ? <Text style={{ fontSize: 13 }}>{icon}</Text> : null}
        <Text style={[styles.actionBtnText, { color: disabled ? "#A2958B" : chosen.color }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

export function formatTime(value) {
  if (!value) return "--:--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
}

export function formatClock(value) {
  if (!value) return "--:--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 28,
    gap: 16
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingHorizontal: 2
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: -0.2
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11.5,
    marginTop: 2,
    fontWeight: "600"
  },
  sectionActionBtn: {
    backgroundColor: COLORS.greenSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.greenBorder
  },
  sectionActionText: {
    color: COLORS.greenDark,
    fontSize: 11,
    fontWeight: "800"
  },
  pill: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3
  },
  pillText: {
    fontSize: 10.5,
    fontWeight: "800"
  },
  metricCard: {
    width: "48.2%",
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 6
  },
  metricIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1
  },
  metricDot: {
    width: 8,
    height: 8,
    borderRadius: 4
  },
  metricLabel: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: "700",
    marginTop: 2
  },
  metricValue: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "900"
  },
  metricUnit: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  metricNote: {
    color: COLORS.muted,
    fontSize: 10.5,
    fontWeight: "600",
    marginTop: 2
  },
  actionBtn: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5
  },
  actionBtnText: {
    fontWeight: "800",
    fontSize: 12.5
  }
});
