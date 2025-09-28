import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { GameDetailsType } from "../constants/types";
import { useGameStore } from "../store/useGameStore";

const GameCard = ({ game }: { game: GameDetailsType }) => {
  const router = useRouter();
  const { level } = useGameStore();

  if (!game.isActive) {
    return;
  }

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        onPress={() => {
          if (game.isActive) {
            router.push({
              pathname: "/(game)/gameDetails",
              params: {
                id: game.id,
              },
            });
          }
        }}
      >
        <Image
          source={require("@/assets/images/react-logo.png")}
          style={{ aspectRatio: 1 }}
          contentFit="contain"
        />

        <ThemedText type="defaultSemiBold" style={styles.textName}>
          {game.name}
        </ThemedText>
        <ThemedText type="default" style={styles.textLevel}>
          Level {level}/{game.levelsToBeat}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};

export default GameCard;

const styles = StyleSheet.create({
  container: {
    width: "40%",
    borderColor: "blue",
    borderWidth: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
  },
  textName: {
    textAlign: "center",
  },
  textLevel: {
    textAlign: "center",
    color: "#777",
  },
});
