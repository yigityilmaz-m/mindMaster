import { Stack } from "expo-router";
import React from "react";

import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Games",
        }}
      />
      <Stack.Screen
        name="patternGame"
        options={{
          title: "Pattern Game",
        }}
      />
      <Stack.Screen
        name="gameDetails"
        options={{
          title: "",
          headerTintColor: "#fff",
          headerBackButtonDisplayMode: "minimal",
          headerTransparent: true,
        }}
      />
    </Stack>
  );
}
