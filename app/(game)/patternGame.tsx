// components/PatternGame.tsx
import React, { JSX } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import GameMenu from "../components/gameMenu";
import Timer from "../components/timer";
import { GameData } from "../constants/gameData";
import { usePatternGame } from "../hooks/usePatternGame";

const { width } = Dimensions.get("window");
const BUTTON_MARGIN = 5;

export const PatternGame: React.FC = () => {
  const {
    grid,
    gameState,
    score,
    level,
    difficulty,
    memoTime,
    gameTime,
    currentDifficulty,
    gridSize,
    setGameState,
    handleButtonPress,
    resetGame,
    startGame,
  } = usePatternGame();

  const buttonSize = (width - 80) / gridSize.x;
  const [buttonScale] = React.useState<Animated.Value>(new Animated.Value(1));
  const Game = GameData.patternGame;

  const animateButton = (): void => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 1.1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePress = (index: number): void => {
    animateButton();
    handleButtonPress(index);
  };

  const renderButton = (index: number): JSX.Element => {
    const isActive = grid[index];
    const backgroundColor = isActive ? "#4CAF50" : "#ddd";

    return (
      <Animated.View
        key={index}
        style={{
          transform: [{ scale: buttonScale }],
          margin: BUTTON_MARGIN,
        }}
      >
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor,
              width: buttonSize,
              height: buttonSize,
            },
            gameState === "recall" && styles.recallButton,
          ]}
          onPress={() => handlePress(index)}
          disabled={gameState !== "recall"}
        />
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{Game.name}</Text>
        <View style={styles.info}>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>{difficulty}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>Level {level}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>Score {score}</Text>
          </View>
        </View>

        {gameState !== "game Over" && (
          <Timer
            totalTime={
              gameState === "memorize"
                ? currentDifficulty.memorizeTime
                : currentDifficulty.gameTime
            }
            currentTime={gameState === "memorize" ? memoTime - 1 : gameTime - 1}
            gameState={gameState}
            textMemorize="Memorize!"
            textRecall="Select the pattern!"
          />
        )}
      </View>

      <View
        style={[
          styles.grid,
          { width: gridSize.x * (buttonSize + BUTTON_MARGIN * 2) },
        ]}
      >
        {Array(gridSize.x * gridSize.y)
          .fill(null)
          .map((_, index) => renderButton(index))}
      </View>

      <GameMenu
        gameState={gameState}
        setGameState={setGameState}
        score={score}
        startGame={startGame}
      ></GameMenu>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#617bb8",
    paddingTop: 50,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    width: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginVertical: 20,
  },
  info: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    fontSize: 18,
    marginBottom: 10,
  },
  infoCard: {
    backgroundColor: "#555555",
    padding: 15,
    paddingVertical: 5,
    borderRadius: 30,
  },
  infoText: { textTransform: "capitalize", color: "white" },

  timer: {
    fontSize: 16,
    textAlign: "center",
    textAlignVertical: "center",
    fontWeight: "bold",
    color: "#fff",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 100,
  },
  button: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#999",
  },
  recallButton: {
    borderColor: "#333",
  },
  controls: {
    marginBottom: 40,
    alignItems: "center",
  },
  buttonControl: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default PatternGame;
