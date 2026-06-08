import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, ScrollView, Pressable, TextInput } from "react-native";
import { Screen, Card, Badge } from "../components/ui";
import { colors, spacing, radii, typography, categoryColors } from "../theme/theme";
import { CATEGORIES, categoryByKey } from "../data/categories";
import { useContent } from "../context/ContentContext";
import { useProgress } from "../context/ProgressContext";

const FILTERS = [{ key: "all", label: "Бүгд", icon: "✨" }, ...CATEGORIES];

export default function LessonsScreen({ navigation, route }) {
  const initial = route.params?.category || "all";
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState("");
  const { lessons, loading } = useContent();
  const { readLessons } = useProgress();

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons.filter((l) => {
      const matchCat = active === "all" || l.category === active;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        (l.title || "").toLowerCase().includes(q) ||
        (l.summary || "").toLowerCase().includes(q)
      );
    });
  }, [lessons, active, query]);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Хичээлүүд</Text>
        <Text style={styles.subtitle}>Ангиллаар сурч, мэдлэгээ бэхжүүл</Text>
      </View>

      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Хичээл хайх..."
          placeholderTextColor={colors.textFaint}
          style={styles.search}
        />
      </View>

      <View style={styles.chipsRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((item) => {
            const selected = active === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setActive(item.key)}
                style={[styles.chip, selected && styles.chipActive]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextActive]}>
                  {item.icon} {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>{loading ? "Ачааллаж байна..." : "Хичээл олдсонгүй"}</Text>
        }
        renderItem={({ item }) => {
          const cat = categoryByKey(item.category);
          const c = categoryColors[item.category] || categoryColors.default;
          const isRead = !!readLessons[item.id];
          return (
            <Card
              style={styles.card}
              onPress={() => navigation.navigate("LessonDetail", { lessonId: item.id })}
            >
              <View style={styles.cardTop}>
                <Badge label={cat?.label || item.category} icon={cat?.icon} color={c.color} soft={c.soft} />
                {isRead ? <Text style={styles.readTick}>✓ Уншсан</Text> : null}
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSummary} numberOfLines={2}>
                {item.summary}
              </Text>
              <Text style={styles.cardMeta}>⏱ {item.readMinutes || 4} мин унших</Text>
            </Card>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title: { ...typography.display, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted, marginTop: 2 },

  searchWrap: {
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
  },
  searchIcon: { fontSize: 15, marginRight: 6 },
  search: { flex: 1, paddingVertical: 12, ...typography.body, color: colors.text },

  chipsRow: { marginTop: spacing.lg, marginBottom: spacing.xs },
  chips: { paddingHorizontal: 20, gap: 8, alignItems: "center" },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { ...typography.label, color: colors.textMuted },
  chipTextActive: { color: "#FFFFFF" },

  list: { padding: 20, paddingTop: spacing.lg },
  card: { marginBottom: 12 },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  readTick: { ...typography.caption, color: colors.success },
  cardTitle: { ...typography.h3, color: colors.text, marginTop: 10 },
  cardSummary: { ...typography.body, color: colors.textMuted, marginTop: 4 },
  cardMeta: { ...typography.caption, color: colors.textFaint, marginTop: 10 },
  empty: { textAlign: "center", color: colors.textMuted, marginTop: 40 },
});
