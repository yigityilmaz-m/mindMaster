import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity } from "react-native";

import { DifficultySelector } from "@/app/components/difficultySelector";
import { GameData } from "@/app/constants/gameData";
import { Difficulty } from "@/app/constants/types";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

export default function GameDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gameData = id ? GameData[id as keyof typeof GameData] : null;
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const router = useRouter();

  return (
    <>
      <ParallaxScrollView
        headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
        headerImage={
          <Image
            source={require("@/assets/images/partial-react-logo.png")}
            style={styles.reactLogo}
          />
        }
      >
        <ThemedView style={[styles.titleContainer]}>
          <ThemedText type="title">{gameData?.name}</ThemedText>
        </ThemedView>
        <DifficultySelector
          difficulty={difficulty}
          setDifficulty={setDifficulty}
        ></DifficultySelector>
        <ThemedView>
          <ThemedText type="subtitle">Benefits</ThemedText>
        </ThemedView>
        {gameData?.benefits?.map((benefit, index) => {
          return (
            <ThemedView style={styles.benefitCard} key={index}>
              <ThemedText type="default">{benefit}</ThemedText>
            </ThemedView>
          );
        })}
      </ParallaxScrollView>
      <ThemedView style={styles.startGameButton}>
        <TouchableOpacity
          onPress={() => {
            router.push({
              pathname: "/(game)/[game]",
              params: {
                game: GameData.patternGame.id,
              },
            });
          }}
        >
          <ThemedText type="title" style={{ textAlign: "center" }}>
            Start Game
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "center",
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  link: {
    paddingTop: 20,
    fontSize: 20,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  benefitCard: {
    borderWidth: 1,
    padding: 5,
    paddingLeft: 10,
    borderColor: "#084a86",
    borderRadius: 10,
  },
  startGameButton: {
    position: "absolute",
    flex: 1,
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "#084a86",
    padding: 20,
    width: "95%",
    borderRadius: 40,
  },
});
