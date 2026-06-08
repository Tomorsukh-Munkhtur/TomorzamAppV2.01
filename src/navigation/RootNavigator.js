import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Tabs from "./Tabs";
import LessonDetailScreen from "../screens/LessonDetailScreen";
import ExamPlayScreen from "../screens/ExamPlayScreen";
import ExamResultScreen from "../screens/ExamResultScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="LessonDetail" component={LessonDetailScreen} />
      <Stack.Screen
        name="ExamPlay"
        component={ExamPlayScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="ExamResult"
        component={ExamResultScreen}
        options={{ gestureEnabled: false, animation: "fade" }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ presentation: "modal" }}
      />
    </Stack.Navigator>
  );
}
