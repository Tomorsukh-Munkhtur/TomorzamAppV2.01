import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { colors, radii, shadows, spacing } from "../../theme/theme";

// A surface card. Pass `onPress` to make it tappable with press feedback.
export default function Card({ children, onPress, style, elevated = true }) {
  const content = (
    <View style={[styles.card, elevated && shadows.sm, style]}>{children}</View>
  );
  if (!onPress) return content;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [pressed && styles.pressed]}
      android_ripple={{ color: colors.surfaceAlt }}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.92, transform: [{ scale: 0.99 }] },
});
