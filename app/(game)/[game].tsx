import { GameData } from "@/app/constants/gameData";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";

export default function GameScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const router = useRouter();

  const gameData = id ? GameData[id as keyof typeof GameData] : null;

  useEffect(() => {
    if (!gameData) {
      console.log("first");
      router.back();
    }
  }, [id, gameData]);

  if (!gameData) {
    return null;
  }

  const GameComponent = gameData.component;

  return <GameComponent />;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  description: { fontSize: 16, color: "#666", marginBottom: 20 },
});
