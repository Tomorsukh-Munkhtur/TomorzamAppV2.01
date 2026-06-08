import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radii } from "../theme/theme";

import HomeScreen from "../screens/HomeScreen";
import LessonsScreen from "../screens/LessonsScreen";
import ExamsScreen from "../screens/ExamsScreen";
import ProgressScreen from "../screens/ProgressScreen";

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: "🏠",
  Lessons: "📚",
  Exams: "📝",
  Progress: "📊",
};

function TabIcon({ name, focused }) {
  return (
    <View style={styles.iconWrap}>
      <View style={[styles.iconBubble, focused && styles.iconBubbleActive]}>
        <Text style={[styles.icon, focused && styles.iconActive]}>{ICONS[name]}</Text>
      </View>
    </View>
  );
}

export default function Tabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700", marginTop: -2 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 62 + insets.bottom,
          paddingTop: 8,
          paddingBottom: 8 + insets.bottom,
        },
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Нүүр" }} />
      <Tab.Screen name="Lessons" component={LessonsScreen} options={{ title: "Хичээл" }} />
      <Tab.Screen name="Exams" component={ExamsScreen} options={{ title: "Шалгалт" }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: "Прогресс" }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrap: { alignItems: "center", justifyContent: "center" },
  iconBubble: {
    width: 40,
    height: 30,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBubbleActive: { backgroundColor: colors.primarySoft },
  icon: { fontSize: 18, opacity: 0.55 },
  iconActive: { opacity: 1 },
});
