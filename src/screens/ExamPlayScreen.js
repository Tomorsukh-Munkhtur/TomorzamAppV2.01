import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProgressBar, Button } from "../components/ui";
import { colors, spacing, radii, typography } from "../theme/theme";
import { useExamQuestions } from "../context/ContentContext";

export default function ExamPlayScreen({ route, navigation }) {
  const { category = "all", difficulty = "10" } = route.params || {};
  const questions = useExamQuestions(category, difficulty);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const total = questions.length;
  const question = questions[index];
  const selected = answers[index];
  const isLast = index === total - 1;
  const canNext = selected !== undefined;

  const score = useMemo(
    () => questions.reduce((s, q, i) => (answers[i] === q.answerIndex ? s + 1 : s), 0),
    [questions, answers]
  );

  const confirmQuit = () => {
    Alert.alert("Шалгалтаас гарах уу?", "Таны хариултууд хадгалагдахгүй.", [
      { text: "Үргэлжлүүлэх", style: "cancel" },
      { text: "Гарах", style: "destructive", onPress: () => navigation.goBack() },
    ]);
  };

  const next = () => {
    if (isLast) {
      navigation.replace("ExamResult", { category, difficulty, score, total, questions, answers });
      return;
    }
    setIndex((v) => v + 1);
  };

  if (!question) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.empty}>Энэ сонголтод асуулт олдсонгүй.</Text>
        <View style={{ paddingHorizontal: 20 }}>
          <Button title="Буцах" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={confirmQuit} hitSlop={8} style={styles.closeBtn}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
        <Text style={styles.counter}>
          {index + 1} / {total}
        </Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.progressWrap}>
        <ProgressBar value={(index + 1) / total} height={6} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.prompt}>{question.prompt}</Text>

        {question.choices.map((choice, i) => {
          const isSelected = selected === i;
          return (
            <Pressable
              key={`${index}-${i}`}
              onPress={() => setAnswers((p) => ({ ...p, [index]: i }))}
              style={[styles.choice, isSelected && styles.choiceSelected]}
            >
              <View style={[styles.radio, isSelected && styles.radioSelected]}>
                {isSelected ? <View style={styles.radioDot} /> : null}
              </View>
              <Text style={[styles.choiceText, isSelected && styles.choiceTextSelected]}>
                {choice}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={isLast ? "Дуусгах" : "Дараах"}
          size="lg"
          disabled={!canNext}
          onPress={next}
        />
      </View>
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
    paddingVertical: 8,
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
  counter: { ...typography.label, color: colors.textMuted },
  progressWrap: { paddingHorizontal: 20, marginBottom: spacing.lg },

  content: { paddingHorizontal: 20, paddingBottom: 20 },
  prompt: { ...typography.h1, fontSize: 22, color: colors.text, marginBottom: spacing.xl, lineHeight: 30 },

  choice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  choiceSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  choiceText: { ...typography.bodyLg, color: colors.text, flex: 1 },
  choiceTextSelected: { fontWeight: "700" },

  footer: { paddingHorizontal: 20, paddingTop: 8 },
  empty: { textAlign: "center", color: colors.textMuted, marginTop: 80, marginBottom: 20 },
});
