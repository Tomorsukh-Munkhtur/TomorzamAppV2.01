import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Screen, Card, Button } from "../components/ui";
import { colors, spacing, radii, typography, categoryColors } from "../theme/theme";
import { CATEGORIES, DIFFICULTIES } from "../data/categories";
import { useProgress } from "../context/ProgressContext";

const ALL = { key: "all", label: "Бүх ангилал", icon: "✨" };
const CAT_OPTIONS = [ALL, ...CATEGORIES];

export default function ExamsScreen({ navigation }) {
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("10");
  const { bestScores } = useProgress();

  const bestKey = `${category}:${difficulty}`;
  const best = bestScores[bestKey];

  const start = () => {
    navigation.navigate("ExamPlay", { category, difficulty });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Шалгалт</Text>
        <Text style={styles.subtitle}>Ангилал ба түвшингээ сонгож эхэл</Text>

        {/* Category */}
        <Text style={styles.label}>Ангилал</Text>
        <View style={styles.catWrap}>
          {CAT_OPTIONS.map((cat) => {
            const selected = category === cat.key;
            const c = categoryColors[cat.key] || categoryColors.default;
            return (
              <Pressable
                key={cat.key}
                onPress={() => setCategory(cat.key)}
                style={[
                  styles.catChip,
                  selected && { backgroundColor: c.color, borderColor: c.color },
                ]}
              >
                <Text style={[styles.catChipText, selected && { color: "#FFFFFF" }]}>
                  {cat.icon} {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Difficulty */}
        <Text style={styles.label}>Түвшин</Text>
        <View style={styles.diffWrap}>
          {DIFFICULTIES.map((d) => {
            const selected = difficulty === d.key;
            return (
              <Pressable
                key={d.key}
                onPress={() => setDifficulty(d.key)}
                style={[styles.diffCard, selected && styles.diffCardActive]}
              >
                <Text style={[styles.diffCount, selected && { color: colors.primary }]}>{d.key}</Text>
                <Text style={styles.diffNote}>{d.note}</Text>
                <Text style={styles.diffMinutes}>~{d.minutes} мин</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Best score */}
        <Card style={styles.bestCard}>
          <View style={styles.bestRow}>
            <View>
              <Text style={styles.bestLabel}>Энэ сонголтын дээд оноо</Text>
              <Text style={styles.bestValue}>
                {best ? `${best.score}/${best.total}` : "Хараахан байхгүй"}
              </Text>
            </View>
            <Text style={styles.trophy}>{best ? "🏆" : "🎯"}</Text>
          </View>
        </Card>

        <Button title="Шалгалт эхлүүлэх" size="lg" icon="🚀" onPress={start} />
        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  title: { ...typography.display, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: 2, marginBottom: spacing.xl },
  label: { ...typography.label, color: colors.textMuted, marginBottom: spacing.md, textTransform: "uppercase", letterSpacing: 0.5 },

  catWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: spacing.xl },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipText: { ...typography.label, color: colors.textMuted },

  diffWrap: { flexDirection: "row", gap: 10, marginBottom: spacing.xl },
  diffCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: "center",
  },
  diffCardActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  diffCount: { ...typography.h1, color: colors.text },
  diffNote: { ...typography.caption, color: colors.textMuted, marginTop: 2, textAlign: "center" },
  diffMinutes: { ...typography.caption, color: colors.textFaint, marginTop: 4 },

  bestCard: { marginBottom: spacing.xl },
  bestRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  bestLabel: { ...typography.caption, color: colors.textMuted },
  bestValue: { ...typography.h2, color: colors.text, marginTop: 4 },
  trophy: { fontSize: 32 },
});
