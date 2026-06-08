import React, { useEffect, useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button } from "../components/ui";
import { colors, spacing, radii, typography, categoryColors } from "../theme/theme";
import { categoryByKey } from "../data/categories";
import { useLesson, useContent } from "../context/ContentContext";
import { useProgress } from "../context/ProgressContext";

export default function LessonDetailScreen({ route, navigation }) {
  const { lessonId } = route.params || {};
  const lesson = useLesson(lessonId);
  const { lessons } = useContent();
  const { readLessons, markLessonRead } = useProgress();

  const isRead = lesson ? !!readLessons[lesson.id] : false;

  // Auto-mark as read shortly after opening.
  useEffect(() => {
    if (!lesson) return;
    const t = setTimeout(() => markLessonRead(lesson.id), 1500);
    return () => clearTimeout(t);
  }, [lesson, markLessonRead]);

  const related = useMemo(() => {
    if (!lesson) return [];
    return lessons.filter((l) => l.category === lesson.category && l.id !== lesson.id).slice(0, 3);
  }, [lessons, lesson]);

  if (!lesson) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Хичээл олдсонгүй.</Text>
      </SafeAreaView>
    );
  }

  const cat = categoryByKey(lesson.category);
  const c = categoryColors[lesson.category] || categoryColors.default;

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Top bar */}
      <View style={styles.topbar}>
        <Pressable style={styles.iconBtn} onPress={() => navigation.goBack()} hitSlop={8}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        {isRead ? <Badge label="Уншсан" icon="✓" color={colors.success} soft={colors.successSoft} /> : null}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Badge label={cat?.label || lesson.category} icon={cat?.icon} color={c.color} soft={c.soft} />
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.meta}>⏱ {lesson.readMinutes || 4} мин унших</Text>

        <View style={[styles.summaryBox, { borderLeftColor: c.color }]}>
          <Text style={styles.summary}>{lesson.summary}</Text>
        </View>

        <Text style={styles.body}>{lesson.body}</Text>

        {related.length ? (
          <>
            <Text style={styles.relatedHead}>Холбоотой хичээл</Text>
            {related.map((r) => (
              <Pressable
                key={r.id}
                style={styles.relatedItem}
                onPress={() => navigation.push("LessonDetail", { lessonId: r.id })}
              >
                <Text style={styles.relatedTitle}>{r.title}</Text>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            ))}
          </>
        ) : null}

        <View style={{ height: 16 }} />
        <Button
          title={isRead ? "Уншсан ✓" : "Уншсан гэж тэмдэглэх"}
          variant={isRead ? "secondary" : "primary"}
          onPress={() => markLessonRead(lesson.id)}
        />
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  back: { fontSize: 28, color: colors.text, marginTop: -4 },
  content: { paddingHorizontal: 20, paddingTop: 8 },
  title: { ...typography.display, color: colors.text, marginTop: 12 },
  meta: { ...typography.caption, color: colors.textFaint, marginTop: 6 },
  summaryBox: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderLeftWidth: 4,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  summary: { ...typography.bodyLg, color: colors.text, fontWeight: "600" },
  body: { ...typography.bodyLg, color: colors.textMuted, marginTop: spacing.lg, lineHeight: 26 },
  relatedHead: { ...typography.h3, color: colors.text, marginTop: spacing.xxl, marginBottom: spacing.md },
  relatedItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  relatedTitle: { ...typography.body, color: colors.text, flex: 1 },
  chevron: { fontSize: 22, color: colors.textFaint },
  notFound: { textAlign: "center", marginTop: 80, color: colors.textMuted },
});
