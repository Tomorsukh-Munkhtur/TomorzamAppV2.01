import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Screen, Card, Badge, ProgressBar, SectionHeader } from "../components/ui";
import { colors, spacing, radii, typography, shadows, categoryColors } from "../theme/theme";
import { CATEGORIES } from "../data/categories";
import { useContent } from "../context/ContentContext";
import { useProgress } from "../context/ProgressContext";

export default function HomeScreen({ navigation }) {
  const { lessons } = useContent();
  const { readLessons, stats } = useProgress();

  const totalLessons = lessons.length;
  const readCount = useMemo(
    () => lessons.filter((l) => readLessons[l.id]).length,
    [lessons, readLessons]
  );
  const overall = totalLessons ? readCount / totalLessons : 0;

  const nextLesson = useMemo(
    () => lessons.find((l) => !readLessons[l.id]) || lessons[0],
    [lessons, readLessons]
  );

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Сайн байна уу 👋</Text>
            <Text style={styles.brand}>Төмөр Зам Аппликэшн</Text>
          </View>
          <Pressable
            style={styles.settingsBtn}
            onPress={() => navigation.navigate("Settings")}
            hitSlop={8}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </Pressable>
        </View>

        {/* Progress hero */}
        <View style={[styles.hero, shadows.lg]}>
          <Text style={styles.heroLabel}>Таны явц</Text>
          <Text style={styles.heroPct}>{Math.round(overall * 100)}%</Text>
          <View style={styles.heroBar}>
            <ProgressBar value={overall} color="#FFFFFF" track="rgba(255,255,255,0.25)" height={10} />
          </View>
          <Text style={styles.heroSub}>
            {readCount}/{totalLessons} хичээл уншсан · {stats.examsTaken} шалгалт өгсөн
          </Text>
        </View>

        {/* Continue learning */}
        {nextLesson ? (
          <Card style={styles.continueCard} onPress={() => navigation.navigate("LessonDetail", { lessonId: nextLesson.id })}>
            <Badge label="Үргэлжлүүлэх" icon="▶️" color={colors.accent} soft={colors.accentSoft} />
            <Text style={styles.continueTitle}>{nextLesson.title}</Text>
            <Text style={styles.continueSummary} numberOfLines={2}>
              {nextLesson.summary}
            </Text>
          </Card>
        ) : null}

        {/* Categories */}
        <SectionHeader title="Ангилал" actionLabel="Бүгд →" onAction={() => navigation.navigate("Lessons")} />
        <View style={styles.catGrid}>
          {CATEGORIES.map((cat) => {
            const c = categoryColors[cat.key] || categoryColors.default;
            const count = lessons.filter((l) => l.category === cat.key).length;
            return (
              <Pressable
                key={cat.key}
                style={[styles.catCard, shadows.sm]}
                onPress={() => navigation.navigate("Lessons", { category: cat.key })}
              >
                <View style={[styles.catIcon, { backgroundColor: c.soft }]}>
                  <Text style={{ fontSize: 22 }}>{cat.icon}</Text>
                </View>
                <Text style={styles.catLabel}>{cat.label}</Text>
                <Text style={styles.catCount}>{count} хичээл</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Quick exam CTA */}
        <SectionHeader title="Шалгалт өг" />
        <Card style={styles.examCta} onPress={() => navigation.navigate("Exams")}>
          <View style={styles.examCtaRow}>
            <View style={[styles.examCtaIcon]}>
              <Text style={{ fontSize: 26 }}>📝</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.examCtaTitle}>Мэдлэгээ сорь</Text>
              <Text style={styles.examCtaSub}>10, 25 эсвэл 50 асуултаар сорилго өг</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </View>
        </Card>

        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 8 },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.lg },
  hello: { ...typography.label, color: colors.textMuted },
  brand: { ...typography.h1, color: colors.text, marginTop: 2 },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  settingsIcon: { fontSize: 18 },

  hero: {
    backgroundColor: colors.primary,
    borderRadius: radii.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  heroLabel: { ...typography.label, color: colors.primaryMuted },
  heroPct: { fontSize: 44, fontWeight: "800", color: "#FFFFFF", marginVertical: 4, letterSpacing: -1 },
  heroBar: { marginTop: 4, marginBottom: 10 },
  heroSub: { ...typography.caption, color: colors.primaryMuted },

  continueCard: { marginBottom: spacing.xl },
  continueTitle: { ...typography.h3, color: colors.text, marginTop: 10 },
  continueSummary: { ...typography.body, color: colors.textMuted, marginTop: 4 },

  catGrid: { flexDirection: "row", gap: 12, marginBottom: spacing.xl },
  catCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catIcon: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  catLabel: { ...typography.h3, fontSize: 15, color: colors.text },
  catCount: { ...typography.caption, color: colors.textFaint, marginTop: 2 },

  examCta: { backgroundColor: colors.text },
  examCtaRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  examCtaIcon: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  examCtaTitle: { ...typography.h3, color: "#FFFFFF" },
  examCtaSub: { ...typography.caption, color: "#94A3B8", marginTop: 2 },
  chevron: { fontSize: 28, color: "#FFFFFF", fontWeight: "300" },
});
