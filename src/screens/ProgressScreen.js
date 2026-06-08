import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Screen, StatCard, Card, ProgressBar, SectionHeader } from "../components/ui";
import { colors, spacing, radii, typography, categoryColors } from "../theme/theme";
import { CATEGORIES, categoryByKey } from "../data/categories";
import { useContent } from "../context/ContentContext";
import { useProgress } from "../context/ProgressContext";

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "дөнгөж сая";
  if (m < 60) return `${m} мин өмнө`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} цаг өмнө`;
  const d = Math.floor(h / 24);
  return `${d} өдрийн өмнө`;
}

export default function ProgressScreen() {
  const { lessons } = useContent();
  const { readLessons, examResults, stats } = useProgress();

  const perCategory = useMemo(
    () =>
      CATEGORIES.map((cat) => {
        const all = lessons.filter((l) => l.category === cat.key);
        const read = all.filter((l) => readLessons[l.id]).length;
        return { ...cat, total: all.length, read, ratio: all.length ? read / all.length : 0 };
      }),
    [lessons, readLessons]
  );

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Прогресс</Text>
        <Text style={styles.subtitle}>Таны сурлагын явц</Text>

        {/* Stat cards */}
        <View style={styles.statsRow}>
          <StatCard value={stats.lessonsRead} label="Уншсан хичээл" icon="📚" accent={colors.primary} />
          <StatCard value={stats.examsTaken} label="Өгсөн шалгалт" icon="📝" accent={colors.accent} />
          <StatCard value={`${stats.avgPercent}%`} label="Дундаж оноо" icon="🎯" accent={colors.success} />
        </View>

        {/* Per category */}
        <SectionHeader title="Ангиллын явц" />
        {perCategory.map((cat) => {
          const c = categoryColors[cat.key] || categoryColors.default;
          return (
            <Card key={cat.key} style={styles.catCard}>
              <View style={styles.catRow}>
                <Text style={styles.catIcon}>{cat.icon}</Text>
                <Text style={styles.catLabel}>{cat.label}</Text>
                <Text style={styles.catCount}>
                  {cat.read}/{cat.total}
                </Text>
              </View>
              <ProgressBar value={cat.ratio} color={c.color} />
            </Card>
          );
        })}

        {/* History */}
        <SectionHeader title="Сүүлийн шалгалтууд" />
        {examResults.length === 0 ? (
          <Card>
            <Text style={styles.empty}>Та хараахан шалгалт өгөөгүй байна. Эхний сорилгоо өгөөрэй! 🚀</Text>
          </Card>
        ) : (
          examResults.slice(0, 10).map((r) => {
            const cat = categoryByKey(r.category);
            const pct = Math.round((r.score / r.total) * 100);
            const good = pct >= 70;
            return (
              <Card key={r.id} style={styles.histItem}>
                <View style={styles.histLeft}>
                  <Text style={styles.histTitle}>
                    {cat ? cat.label : "Бүх ангилал"} · {r.difficulty} асуулт
                  </Text>
                  <Text style={styles.histTime}>{timeAgo(r.at)}</Text>
                </View>
                <Text style={[styles.histScore, { color: good ? colors.success : colors.accent }]}>
                  {r.score}/{r.total}
                </Text>
              </Card>
            );
          })
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20 },
  title: { ...typography.display, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: 2, marginBottom: spacing.xl },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: spacing.xxl },

  catCard: { marginBottom: spacing.md },
  catRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  catIcon: { fontSize: 18, marginRight: 8 },
  catLabel: { ...typography.h3, fontSize: 15, color: colors.text, flex: 1 },
  catCount: { ...typography.label, color: colors.textMuted },

  histItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.sm },
  histLeft: { flex: 1 },
  histTitle: { ...typography.body, color: colors.text, fontWeight: "600" },
  histTime: { ...typography.caption, color: colors.textFaint, marginTop: 2 },
  histScore: { ...typography.h2 },
  empty: { ...typography.body, color: colors.textMuted, lineHeight: 22 },
});
