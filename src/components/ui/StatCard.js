import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radii, spacing, typography, shadows } from "../../theme/theme";

export default function StatCard({ value, label, icon, accent = colors.primary }) {
  return (
    <View style={[styles.card, shadows.sm]}>
      <View style={[styles.iconWrap, { backgroundColor: `${accent}1A` }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  icon: { fontSize: 18 },
  value: { ...typography.h1 },
  label: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});
