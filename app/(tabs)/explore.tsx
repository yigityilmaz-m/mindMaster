// App.tsx
import React, { JSX, useEffect, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Difficulty,
  DifficultySettings,
  GameState,
  GridSize,
} from "../constants/types";

const { width } = Dimensions.get("window");

const DIFFICULTY_LEVELS: Record<Difficulty, DifficultySettings> = {
  easy: {
    memorizeTime: 3,
    gridSize: { x: 3, y: 3 },
    gameTime: 0,
  },
  medium: {
    memorizeTime: 3,
    gridSize: { x: 3, y: 4 },
    gameTime: 0,
  },
  hard: {
    memorizeTime: 3,
    gridSize: { x: 4, y: 4 },
    gameTime: 0,
  },
};

const BUTTON_MARGIN = 5;

const App = () => {
  const [grid, setGrid] = useState<boolean[]>([]);
  const [pattern, setPattern] = useState<number[]>([]);
  const [gameState, setGameState] = useState<GameState>("memorize");
  const [score, setScore] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(3);
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [buttonScale] = useState<Animated.Value>(new Animated.Value(1));

  const currentDifficulty: DifficultySettings = DIFFICULTY_LEVELS[difficulty];
  const gridSize: GridSize = currentDifficulty.gridSize;
  const buttonSize: number = (width - 80) / gridSize.x;

  // Initialize the grid
  const initializeGrid = (): boolean[] => {
    const newGrid: boolean[] = Array(gridSize.x * gridSize.y).fill(false);
    setGrid(newGrid);
    return newGrid;
  };

  // Generate random pattern
  const generatePattern = (currentLevel: number): number[] => {
    const patternSize: number = Math.min(
      currentLevel + 2,
      Math.round((gridSize.x * gridSize.y) / 2)
    );
    console.log(patternSize);
    const newPattern: number[] = [];
    const availablePositions: number[] = Array(gridSize.x * gridSize.y)
      .fill(null)
      .map((_, i: number) => i);

    for (let i = 0; i < patternSize; i++) {
      const randomIndex: number = Math.floor(
        Math.random() * availablePositions.length
      );
      const position: number = availablePositions.splice(randomIndex, 1)[0];
      newPattern.push(position);
    }

    return newPattern;
  };

  // Button press animation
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

  // Start new game
  const startGame = (): void => {
    const newGrid: boolean[] = initializeGrid();
    const newPattern: number[] = generatePattern(level);
    setPattern(newPattern);
    setGameState("memorize");
    setTimeLeft(currentDifficulty.memorizeTime);

    // Show pattern
    const gridWithPattern: boolean[] = [...newGrid];
    newPattern.forEach((pos: number) => {
      gridWithPattern[pos] = true;
    });
    setGrid(gridWithPattern);
  };

  // Handle button press during recall phase
  const handleButtonPress = (index: number): void => {
    if (gameState !== "recall") return;

    animateButton();
    const isCorrect: boolean = pattern.includes(index);
    const newGrid: boolean[] = [...grid];

    if (isCorrect) {
      newGrid[index] = true;
      setGrid(newGrid);

      // Check if all pattern buttons have been found
      const foundCount: number = newGrid.filter(
        (cell: boolean, idx: number) => pattern.includes(idx) && cell
      ).length;

      if (foundCount === pattern.length) {
        // Level completed
        const newScore: number = score + level * 10;
        setScore(newScore);
        const newLevel: number = level + 1;
        setLevel(newLevel);

        setTimeout(() => {
          Alert.alert(
            "Great Job!",
            `Level ${level} completed! Score: ${newScore}`,
            [{ text: "Next Level", onPress: startGame }]
          );
        }, 500);
      }
    } else {
      // Wrong button pressed
      setGameState("gameOver");
      setTimeout(() => {
        Alert.alert(
          "Game Over",
          `Final Score: ${score}\nLevel Reached: ${level}`,
          [{ text: "Play Again", onPress: resetGame }]
        );
      }, 500);
    }
  };

  const resetGame = (): void => {
    setScore(0);
    setLevel(1);
    startGame();
  };

  // Timer effect for memorize phase
  useEffect(() => {
    if (gameState === "memorize" && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (gameState === "memorize" && timeLeft === 0) {
      // Switch to recall phase
      setGameState("recall");
      setGrid(Array(gridSize.x * gridSize.y).fill(false));
    }
  }, [gameState, timeLeft]);

  // Initialize game on component mount and when difficulty changes
  useEffect(() => {
    startGame();
  }, [difficulty]);

  const renderButton = (index: number): JSX.Element => {
    const isPatternButton: boolean = pattern.includes(index);
    const isActive: boolean = grid[index];

    let backgroundColor: string = "#ddd"; // Default color

    if (gameState === "memorize") {
      backgroundColor = isActive ? "#4CAF50" : "#ddd";
    } else if (gameState === "recall") {
      backgroundColor = isActive ? "#4CAF50" : "#ddd";
    }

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
          onPress={() => handleButtonPress(index)}
          disabled={gameState !== "recall"}
        />
      </Animated.View>
    );
  };

  const renderDifficultySelector = (): JSX.Element => (
    <View style={styles.difficultyContainer}>
      {(Object.keys(DIFFICULTY_LEVELS) as Difficulty[]).map(
        (diff: Difficulty) => (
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
              {diff.charAt(0).toUpperCase() + diff.slice(1)}
            </Text>
          </TouchableOpacity>
        )
      )}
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

        {gameState === "memorize" && (
          <Text style={styles.timer}>
            Memorize the pattern! Time: {timeLeft}s
          </Text>
        )}
        {gameState === "recall" && (
          <Text style={styles.timer}>Now select the pattern buttons!</Text>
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
          .map((_, index: number) => renderButton(index))}
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.buttonControl} onPress={resetGame}>
          <Text style={styles.buttonText}>Restart Game</Text>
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
    textAlign: "center",
  },
  info: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },
  difficultyContainer: {
    flexDirection: "row",
    marginBottom: 10,
    justifyContent: "center",
  },
  difficultyButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: "#e0e0e0",
    minWidth: 80,
    alignItems: "center",
  },
  difficultyButtonActive: {
    backgroundColor: "#2196F3",
  },
  difficultyText: {
    color: "#666",
    fontWeight: "bold",
    fontSize: 14,
  },
  difficultyTextActive: {
    color: "white",
  },
  timer: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E91E63",
    textAlign: "center",
    marginTop: 5,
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

export default App;
