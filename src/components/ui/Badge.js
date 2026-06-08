import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { radii, typography, colors } from "../../theme/theme";

// A small pill label. Pass color/soft (e.g. from categoryColors) or use default.
export default function Badge({ label, icon, color = colors.primary, soft = colors.primarySoft }) {
  return (
    <View style={[styles.badge, { backgroundColor: soft }]}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={[styles.text, { color }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.full,
    alignSelf: "flex-start",
  },
  icon: { fontSize: 12 },
  text: { ...typography.caption },
});
