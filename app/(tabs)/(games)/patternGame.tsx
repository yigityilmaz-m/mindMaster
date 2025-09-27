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
import Timer from "../../components/timer";
import { Difficulty } from "../../constants/types";
import { usePatternGame } from "../../hooks/usePatternGame";

const { width } = Dimensions.get("window");
const BUTTON_MARGIN = 5;

interface PatternGameProps {
  onGameOver?: (score: number, level: number) => void;
  onLevelComplete?: (score: number, level: number) => void;
}

export const PatternGame: React.FC<PatternGameProps> = ({
  onGameOver,
  onLevelComplete,
}) => {
  const {
    grid,
    pattern,
    gameState,
    score,
    level,
    memoTime,
    gameTime,
    difficulty,
    currentDifficulty,
    gridSize,
    setDifficulty,
    handleButtonPress,
    resetGame,
  } = usePatternGame();

  const buttonSize = (width - 80) / gridSize.x;
  const [buttonScale] = React.useState<Animated.Value>(new Animated.Value(1));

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

  const renderDifficultySelector = (): JSX.Element => (
    <View style={styles.difficultyContainer}>
      {(["easy", "medium", "hard"] as Difficulty[]).map((diff: Difficulty) => (
        <TouchableOpacity
          key={diff}
          style={[
            styles.difficultyButton,
            difficulty === diff && styles.difficultyButtonActive,
          ]}
          onPress={() => setDifficulty(diff)}
        >
          <Text
            style={[
              styles.difficultyText,
              difficulty === diff && styles.difficultyTextActive,
            ]}
          >
            {diff}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pattern Memory Game</Text>
        <Text style={styles.info}>
          Level: {level} | Score: {score}
        </Text>
        {renderDifficultySelector()}

        {gameState !== "gameOver" && (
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

      <View style={styles.controls}>
        <TouchableOpacity style={styles.buttonControl} onPress={resetGame}>
          <Text style={styles.buttonText}>Restart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
    width: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  info: {
    fontSize: 18,
    marginBottom: 10,
  },
  difficultyContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  difficultyButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: "#e0e0e0",
  },
  difficultyButtonActive: {
    backgroundColor: "#2196F3",
  },
  difficultyText: {
    color: "#666",
    fontWeight: "bold",
  },
  difficultyTextActive: {
    color: "white",
  },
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
    marginBottom: 30,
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
