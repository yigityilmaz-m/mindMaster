import { create } from "zustand";
import { Difficulty } from "../constants/types";

type GameState = {
  level: number;
  difficulty: Difficulty;
  increaseLevel: (by: number) => void;
  changeDifficulty: (difficulty: Difficulty) => void;
};

export const useGameStore = create<GameState>((set) => ({
  level: 1,
  difficulty: "easy",
  increaseLevel: (by) => set((state) => ({ level: state.level + by })),
  changeDifficulty: (difficulty) =>
    set((state) => ({ difficulty: difficulty })),
}));
