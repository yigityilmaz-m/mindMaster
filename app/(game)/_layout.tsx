import { Stack } from "expo-router";
import React from "react";

import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="gameDetails" />
      <Stack.Screen
        name="patternGame"
        options={{
          title: "Pattern Game",
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
