import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import PatternGame from "./patternGame";

// Define your game data
const GAME_DATA = {
  patternGames: {
    title: "Pattern Game",
    component: PatternGame,
    description: "Match the patterns",
  },
  // Add more games as needed
};

export default function GameScreen() {
  const { game } = useLocalSearchParams<{ game: string }>();
  const router = useRouter();

  console.log(game);
  // Get the game data based on the dynamic parameter
  const gameData = game ? GAME_DATA[game as keyof typeof GAME_DATA] : null;

  useEffect(() => {
    if (!gameData) {
      // Game not found, redirect or show error
      console.log("first");
      router.back();
    }
  }, [game, gameData]);

  if (!gameData) {
    return (
      <View style={styles.container}>
        <Text>Game not found!</Text>
      </View>
    );
  }

  const GameComponent = gameData.component;

  return <GameComponent />;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  description: { fontSize: 16, color: "#666", marginBottom: 20 },
});
