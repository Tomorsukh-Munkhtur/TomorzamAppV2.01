import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Screen, Button } from "../components/ui";
import { colors, spacing, radii, typography, shadows } from "../theme/theme";
import { categoryByKey } from "../data/categories";
import { useProgress } from "../context/ProgressContext";

function feedback(pct) {
  if (pct >= 90) return { emoji: "🏆", title: "Гайхалтай!", color: colors.success };
  if (pct >= 70) return { emoji: "🎉", title: "Сайн байна!", color: colors.primary };
  if (pct >= 50) return { emoji: "💪", title: "Үргэлжлүүл!", color: colors.accent };
  return { emoji: "📚", title: "Дахин оролдоё", color: colors.danger };
}

export default function ExamResultScreen({ route, navigation }) {
  const { category = "all", difficulty = "10", score = 0, total = 0, questions = [], answers = {} } =
    route.params || {};
  const { recordExam } = useProgress();
  const recorded = useRef(false);

  useEffect(() => {
    if (!recorded.current && total > 0) {
      recorded.current = true;
      recordExam({ category, difficulty, score, total });
    }
  }, [category, difficulty, score, total, recordExam]);

  const pct = total ? Math.round((score / total) * 100) : 0;
  const fb = feedback(pct);
  const cat = categoryByKey(category);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Score hero */}
        <View style={[styles.hero, shadows.md]}>
          <Text style={styles.emoji}>{fb.emoji}</Text>
          <Text style={[styles.fbTitle, { color: fb.color }]}>{fb.title}</Text>
          <Text style={styles.scoreBig}>
            {score}
            <Text style={styles.scoreTotal}> / {total}</Text>
          </Text>
          <View style={[styles.pctPill, { backgroundColor: `${fb.color}1A` }]}>
            <Text style={[styles.pctText, { color: fb.color }]}>{pct}% зөв</Text>
          </View>
          <Text style={styles.heroMeta}>
            {cat ? `${cat.label} · ` : "Бүх ангилал · "}
            {difficulty} асуулт
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="Дахин өгөх"
            icon="🔄"
            style={{ flex: 1 }}
            onPress={() => navigation.replace("ExamPlay", { category, difficulty })}
          />
          <Button
            title="Дуусгах"
            variant="secondary"
            style={{ flex: 1 }}
            onPress={() => navigation.navigate("Tabs", { screen: "Home" })}
          />
        </View>

        {/* Review */}
        <Text style={styles.reviewHead}>Хариултын тойм</Text>
        {questions.map((q, i) => {
          const userIdx = answers[i];
          const correct = userIdx === q.answerIndex;
          return (
            <View key={i} style={[styles.reviewCard, shadows.sm]}>
              <View style={styles.reviewTop}>
                <Text style={styles.reviewNum}>Асуулт {i + 1}</Text>
                <Text style={[styles.tag, correct ? styles.tagOk : styles.tagBad]}>
                  {correct ? "✓ Зөв" : "✕ Буруу"}
                </Text>
              </View>
              <Text style={styles.reviewPrompt}>{q.prompt}</Text>

              {!correct && userIdx !== undefined ? (
                <Text style={styles.userAnswer}>Таны хариулт: {q.choices[userIdx]}</Text>
              ) : null}
              <Text style={styles.correctAnswer}>Зөв хариулт: {q.choices[q.answerIndex]}</Text>
              {q.explanation ? <Text style={styles.explanation}>💡 {q.explanation}</Text> : null}
            </View>
          );
        })}
        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.xl,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  emoji: { fontSize: 56 },
  fbTitle: { ...typography.h2, marginTop: 8 },
  scoreBig: { fontSize: 52, fontWeight: "800", color: colors.text, marginTop: 8, letterSpacing: -1 },
  scoreTotal: { fontSize: 28, color: colors.textFaint, fontWeight: "700" },
  pctPill: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: radii.full, marginTop: 8 },
  pctText: { ...typography.label },
  heroMeta: { ...typography.caption, color: colors.textMuted, marginTop: 12 },

  actions: { flexDirection: "row", gap: 12, marginBottom: spacing.xxl },

  reviewHead: { ...typography.h2, color: colors.text, marginBottom: spacing.md },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  reviewTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  reviewNum: { ...typography.caption, color: colors.textMuted },
  tag: { ...typography.caption, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radii.full, overflow: "hidden" },
  tagOk: { backgroundColor: colors.successSoft, color: colors.success },
  tagBad: { backgroundColor: colors.dangerSoft, color: colors.danger },
  reviewPrompt: { ...typography.body, color: colors.text, fontWeight: "600", marginBottom: 8 },
  userAnswer: { ...typography.caption, color: colors.danger, marginBottom: 2 },
  correctAnswer: { ...typography.caption, color: colors.success },
  explanation: { ...typography.caption, color: colors.textMuted, marginTop: 8, lineHeight: 18 },
});
