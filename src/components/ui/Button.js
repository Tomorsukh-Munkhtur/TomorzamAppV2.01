import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator, View } from "react-native";
import { colors, radii, typography } from "../../theme/theme";

// variant: "primary" | "secondary" | "ghost" | "danger"
// size: "md" | "lg"
export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon = null,
  style,
}) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        sizes[size],
        variants[variant].container,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      android_ripple={{ color: "rgba(255,255,255,0.15)" }}
    >
      {loading ? (
        <ActivityIndicator color={variants[variant].text.color} />
      ) : (
        <View style={styles.row}>
          {icon ? <Text style={[styles.icon, variants[variant].text]}>{icon}</Text> : null}
          <Text style={[styles.text, variants[variant].text, size === "lg" && styles.textLg]}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: radii.md, alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.45 },
  text: { ...typography.h3, fontWeight: "700" },
  textLg: { fontSize: 18 },
  icon: { fontSize: 16 },
});

const sizes = StyleSheet.create({
  md: { paddingVertical: 13, paddingHorizontal: 18 },
  lg: { paddingVertical: 16, paddingHorizontal: 22 },
});

const variants = {
  primary: StyleSheet.create({
    container: { backgroundColor: colors.primary },
    text: { color: colors.onPrimary },
  }),
  secondary: StyleSheet.create({
    container: { backgroundColor: colors.primarySoft },
    text: { color: colors.primary },
  }),
  ghost: StyleSheet.create({
    container: { backgroundColor: "transparent" },
    text: { color: colors.textMuted },
  }),
  danger: StyleSheet.create({
    container: { backgroundColor: colors.dangerSoft },
    text: { color: colors.danger },
  }),
};
