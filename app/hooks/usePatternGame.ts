// hooks/usePatternGame.ts
import { useCallback, useEffect, useState } from "react";
import { GameConfig, GameState } from "../constants/types";
import { useGameStore } from "../store/useGameStore";

const DIFFICULTY_LEVELS: GameConfig = {
  easy: { memorizeTime: 3, gameTime: 10, gridSize: { x: 3, y: 3 } },
  medium: { memorizeTime: 3, gameTime: 8, gridSize: { x: 3, y: 4 } },
  hard: { memorizeTime: 3, gameTime: 6, gridSize: { x: 4, y: 4 } },
};
interface PatternGameProps {
  onGameOver?: (score: number, level: number) => void;
  onLevelComplete?: (score: number, level: number) => void;
}
export const usePatternGame = () => {
  const [grid, setGrid] = useState<boolean[]>([]);
  const [pattern, setPattern] = useState<number[]>([]);
  const [gameState, setGameState] = useState<GameState>("memorize");
  const [score, setScore] = useState<number>(0);
  const [memoTime, setMemoTime] = useState<number>(3);
  const [gameTime, setGameTime] = useState<number>(10);

  const { difficulty, level, increaseLevel } = useGameStore();

  const currentDifficulty = DIFFICULTY_LEVELS[difficulty];
  const gridSize = currentDifficulty.gridSize;

  const generatePattern = useCallback(
    (currentLevel: number): number[] => {
      const patternSize = Math.min(
        currentLevel + 2,
        Math.round(gridSize.x * gridSize.y) / 2
      );
      const newPattern: number[] = [];
      const availablePositions: number[] = Array(gridSize.x * gridSize.y)
        .fill(null)
        .map((_, i) => i);

      for (let i = 0; i < patternSize; i++) {
        const randomIndex = Math.floor(
          Math.random() * availablePositions.length
        );
        const position = availablePositions.splice(randomIndex, 1)[0];
        newPattern.push(position);
      }
      console.log(newPattern);

      return newPattern;
    },
    [gridSize]
  );

  const initializeGrid = useCallback((): boolean[] => {
    const newGrid: boolean[] = Array(gridSize.x * gridSize.y).fill(false);
    setGrid(newGrid);
    return newGrid;
  }, [gridSize]);

  const startGame = useCallback((): void => {
    const newGrid = initializeGrid();
    const newPattern = generatePattern(level);
    setScore(0);
    setPattern(newPattern);
    setGameState("memorize");
    setMemoTime(currentDifficulty.memorizeTime);
    setGameTime(currentDifficulty.gameTime);

    const gridWithPattern = [...newGrid];
    newPattern.forEach((pos) => {
      gridWithPattern[pos] = true;
    });
    setGrid(gridWithPattern);
  }, [
    initializeGrid,
    generatePattern,
    level,
    currentDifficulty.memorizeTime,
    currentDifficulty.gameTime,
  ]);

  const handleButtonPress = useCallback(
    (index: number): void => {
      if (gameState !== "recall") return;

      const isCorrect = pattern.includes(index);
      const newGrid = [...grid];

      if (isCorrect) {
        newGrid[index] = true;
        setGrid(newGrid);

        const foundCount = newGrid.filter(
          (cell, idx) => pattern.includes(idx) && cell
        ).length;
        const newScore = score + level * 10 + 100;
        setScore(newScore);
        if (foundCount === pattern.length) {
          setGameState("afterMath");
        }
      } else {
        setGameState("game Over");
      }
    },
    [gameState, pattern, grid, score, level]
  );

  const resetGame = useCallback((): void => {
    setScore(0);
    increaseLevel(0);
    startGame();
  }, [startGame]);

  useEffect(() => {
    if (gameState === "memorize" && memoTime > 0) {
      const memoTimer = setTimeout(() => {
        setMemoTime(memoTime - 1);
      }, 1000);
      return () => clearTimeout(memoTimer);
    } else if (gameState === "memorize" && memoTime === 0) {
      setGameState("recall");
      setGrid(Array(gridSize.x * gridSize.y).fill(false));
    } else if (gameState === "recall" && gameTime > 0) {
      const gameTimer = setTimeout(() => {
        setGameTime(gameTime - 1);
      }, 1000);
      return () => clearTimeout(gameTimer);
    } else if (gameState === "recall" && gameTime === 0) {
      setGameState("game Over");
    }
  }, [gameState, memoTime, gameTime, gridSize]);

  useEffect(() => {
    startGame();
  }, [difficulty, startGame]);

  return {
    grid,
    pattern,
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
  };
};
