import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, Button, Badge } from "../components/ui";
import { colors, spacing, radii, typography } from "../theme/theme";
import { useContent } from "../context/ContentContext";
import { useProgress } from "../context/ProgressContext";

const SOURCE_LABEL = {
  remote: { label: "Онлайн (Supabase)", icon: "☁️", color: colors.success, soft: colors.successSoft },
  cache: { label: "Кэшээс (офлайн)", icon: "💾", color: colors.accent, soft: colors.accentSoft },
  seed: { label: "Суурь контент (офлайн)", icon: "📦", color: colors.textMuted, soft: colors.surfaceAlt },
};

export default function SettingsScreen({ navigation }) {
  const { source, refresh, loading } = useContent();
  const { reset } = useProgress();

  const src = SOURCE_LABEL[source] || SOURCE_LABEL.seed;

  const confirmReset = () => {
    Alert.alert("Прогресс цэвэрлэх үү?", "Унших төлөв болон шалгалтын түүх устана.", [
      { text: "Болих", style: "cancel" },
      { text: "Цэвэрлэх", style: "destructive", onPress: reset },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={8} style={styles.closeBtn}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
        <Text style={styles.title}>Тохиргоо</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Data source */}
        <Text style={styles.sectionLabel}>КОНТЕНТЫН ЭХ СУРВАЛЖ</Text>
        <Card>
          <View style={styles.row}>
            <Text style={styles.rowText}>Одоогийн эх сурвалж</Text>
            <Badge label={src.label} icon={src.icon} color={src.color} soft={src.soft} />
          </View>
          <View style={styles.divider} />
          <Button
            title="Контент шинэчлэх"
            variant="secondary"
            icon="🔄"
            loading={loading}
            onPress={refresh}
          />
          <Text style={styles.hint}>
            Supabase тохируулаагүй үед апп суурь контентоор офлайн ажиллана. Холбосон бол хичээл,
            шалгалт онлайн шинэчлэгдэнэ.
          </Text>
        </Card>

        {/* Data */}
        <Text style={styles.sectionLabel}>ӨГӨГДӨЛ</Text>
        <Card>
          <Button title="Прогрессыг цэвэрлэх" variant="danger" icon="🗑️" onPress={confirmReset} />
          <Text style={styles.hint}>
            Бүх явц зөвхөн таны утсанд хадгалагдана. Бүртгэл шаардлагагүй.
          </Text>
        </Card>

        {/* About */}
        <Text style={styles.sectionLabel}>АППЛИКЭЙШН</Text>
        <Card>
          <View style={styles.row}>
            <Text style={styles.rowText}>Хувилбар</Text>
            <Text style={styles.rowValue}>1.0.0</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.rowText}>Технологи</Text>
            <Text style={styles.rowValue}>React Native + Supabase</Text>
          </View>
        </Card>

        <Text style={styles.footer}>Tomorzam Сургалт · Офлайнд ажиллана</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  close: { fontSize: 16, color: colors.textMuted },
  title: { ...typography.h2, color: colors.text },
  content: { padding: 20 },
  sectionLabel: { ...typography.caption, color: colors.textFaint, letterSpacing: 0.6, marginBottom: spacing.sm, marginTop: spacing.lg },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 4 },
  rowText: { ...typography.body, color: colors.text },
  rowValue: { ...typography.body, color: colors.textMuted },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  hint: { ...typography.caption, color: colors.textFaint, marginTop: spacing.md, lineHeight: 18 },
  footer: { ...typography.caption, color: colors.textFaint, textAlign: "center", marginTop: spacing.xxl },
});
