import { Image } from "expo-image";
import { FlatList, StyleSheet } from "react-native";

import { GameData } from "@/app/constants/gameData";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import GameCard from "../components/gameCard";

export default function HomeScreen() {
  const gameKeys = Object.keys(GameData);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
      headerHeigth={100}
    >
      <ThemedText type="title" style={{ alignSelf: "center" }}>
        Games
      </ThemedText>
      <ThemedView style={styles.titleContainer}>
        <FlatList
          data={gameKeys}
          renderItem={({ item }) => {
            const game = GameData[item];
            return <GameCard game={game}></GameCard>;
          }}
          numColumns={2}
          keyExtractor={(item) => {
            return item;
          }}
          scrollEnabled={false}
        />
      </ThemedView>
      <ThemedView style={styles.stepContainer}></ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    gap: 8,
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
});
