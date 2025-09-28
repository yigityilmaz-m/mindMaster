import PatternGame from "../(game)/patternGame";
import { GameDetailsType } from "./types";

export const GameData: Record<string, GameDetailsType> = {
  patternGame: {
    id: "patternGame",
    name: "Pattern Game",
    levelsToBeat: "400",
    component: PatternGame,
    description: "Match the patterns",
    benefits: [
      "Strengthens visual memory",
      "Increases focus duration",
      "Improves cognitive speed",
    ],
    isActive: true,
  },
  pathFinder: {
    id: "pathFinder",
    name: "Path Finder",
    levelsToBeat: "30",
    component: () => {
      return null;
    },
    description: "Find the Path",
    isActive: false,
  },
};
