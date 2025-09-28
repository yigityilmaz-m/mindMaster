import { ThemedText } from "@/components/themed-text";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { GameState } from "../constants/types";
import { useGameStore } from "../store/useGameStore";

const GameMenu = ({
  gameState,
  score,
  startGame,
}: {
  gameState: GameState;
  score: number;
  setGameState: (state: GameState) => void;
  startGame: () => void;
}) => {
  const { increaseLevel } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <View style={{ position: "absolute", top: 70, right: 20 }}>
        <SimpleLineIcons
          name="menu"
          size={30}
          color="white"
          onPress={() => setIsOpen(true)}
        />
      </View>
      {(isOpen || gameState === "game Over" || gameState === "afterMath") && (
        <TouchableOpacity
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => {
            setIsOpen(false);
          }}
        >
          <View
            style={{
              backgroundColor: "#617bb8",
              padding: 20,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              borderColor: "#555555",
              borderWidth: 5,
            }}
          >
            {gameState == "afterMath" ? (
              <ThemedText type="title">Perfect!</ThemedText>
            ) : (
              gameState == "game Over" && (
                <ThemedText type="title">Game Over</ThemedText>
              )
            )}

            <ThemedText type="subtitle" style={{ marginTop: 10 }}>
              Score
            </ThemedText>
            <ThemedText type="subtitle" style={{ color: "#eecc00" }}>
              {score}
            </ThemedText>
            <View
              style={{
                flexDirection: "row",
                marginVertical: 10,
              }}
            >
              <CustomButton
                title="Quit"
                color="#b000aa"
                onPress={() => {
                  if (router.canGoBack()) {
                    router.back();
                  }
                }}
              />
              <CustomButton
                title="Again"
                color="#084a86"
                onPress={() => {
                  setIsOpen(false);
                  startGame();
                }}
              />
            </View>
            {gameState == "afterMath" && (
              <CustomButton
                title="Next Level"
                color="#eecc00"
                onPress={() => {
                  increaseLevel(1);
                  startGame();
                }}
              />
            )}
            {isOpen &&
              gameState !== "afterMath" &&
              gameState !== "game Over" && (
                <CustomButton
                  title="Resume"
                  color="red"
                  onPress={() => {
                    setIsOpen(false);
                  }}
                />
              )}
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};

export default GameMenu;

const CustomButton = ({
  title,
  color,
  onPress,
}: {
  title: string;
  color: string;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, { backgroundColor: color }]}
    >
      <ThemedText type="title">{title}</ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderRadius: 10,
    margin: 5,
    alignItems: "center",
  },
});
