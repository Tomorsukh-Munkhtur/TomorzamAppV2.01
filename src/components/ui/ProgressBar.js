import React from "react";
import { View, StyleSheet } from "react-native";
import { colors, radii } from "../../theme/theme";

// value: 0..1
export default function ProgressBar({ value = 0, color = colors.primary, height = 8, track = colors.surfaceAlt }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: track }]}>
      <View
        style={[
          styles.fill,
          { width: `${pct * 100}%`, backgroundColor: color, borderRadius: height / 2 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: "100%", overflow: "hidden" },
  fill: { height: "100%" },
});
