// hooks/usePatternGame.ts
import { useCallback, useEffect, useState } from "react";
import { Difficulty, GameConfig, GameState } from "../constants/types";

const DIFFICULTY_LEVELS: GameConfig = {
  easy: { memorizeTime: 3, gameTime: 10, gridSize: { x: 3, y: 3 } },
  medium: { memorizeTime: 3, gameTime: 8, gridSize: { x: 3, y: 4 } },
  hard: { memorizeTime: 3, gameTime: 6, gridSize: { x: 4, y: 4 } },
};

export const usePatternGame = (
  gameLevel: number,
  gameDifficulty?: Difficulty
) => {
  const [grid, setGrid] = useState<boolean[]>([]);
  const [pattern, setPattern] = useState<number[]>([]);
  const [gameState, setGameState] = useState<GameState>("memorize");
  const [score, setScore] = useState<number>(0);
  const [level, setLevel] = useState<number>(gameLevel);
  const [memoTime, setMemoTime] = useState<number>(3);
  const [gameTime, setGameTime] = useState<number>(10);

  const [difficulty, setDifficulty] = useState<Difficulty>(
    gameDifficulty ? gameDifficulty : "easy"
  );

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

        if (foundCount === pattern.length) {
          const newScore = score + level * 10;
          setScore(newScore);
          setLevel(level + 1);
        }
      } else {
        setGameState("gameOver");
      }
    },
    [gameState, pattern, grid, score, level]
  );

  const resetGame = useCallback((): void => {
    setScore(0);
    setLevel(1);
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
      setGameState("gameOver");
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
    memoTime,
    gameTime,
    difficulty,
    currentDifficulty,
    gridSize,
    setDifficulty,
    handleButtonPress,
    resetGame,
    startGame,
  };
};
