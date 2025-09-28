// types.ts
export type GameState =
  | "memorize"
  | "recall"
  | "pause"
  | "afterMath"
  | "game Over";

export type Difficulty = "easy" | "medium" | "hard";

export type DifficultySettings = {
  memorizeTime: number;
  gameTime: number;
  gridSize: GridSize;
};

export type GridSize = {
  x: number;
  y: number;
};

export type GameConfig = Record<Difficulty, DifficultySettings>;

export type GameStats = {
  score: number;
  level: number;
  timeLeft: number;
};

export type GameDetailsType = {
  id: string;
  name: string;
  component: React.FC;
  description: string;
  levelsToBeat: string;
  benefits?: string[];
  isActive: boolean;
};
