import { Image } from "expo-image";
import { Button, StyleSheet } from "react-native";

import { GameDetailsType } from "@/app/constants/games";
import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { router, useLocalSearchParams } from "expo-router";

export default function GameDetails() {
  const gameDetails: GameDetailsType = useLocalSearchParams<GameDetailsType>();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">{gameDetails.name}</ThemedText>

        <HelloWave />
      </ThemedView>
      <ThemedView>
        <Button
          title="Go to About"
          onPress={() =>
            router.push({
              pathname: "/(tabs)/(games)/[game]",
              params: { game: gameDetails.name },
            })
          }
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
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
