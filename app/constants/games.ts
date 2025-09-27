export const GamesDetails: Record<string, GameDetailsType> = {
  patternGame: {
    name: "patternGames",
    id: "1",
    levelsToBeat: "30",
  },
  pathFinder: {
    name: "",
    id: "2",
    levelsToBeat: "30",
  },
};

export type GameDetailsType = {
  name: string;
  id: string;
  levelsToBeat: string;
};

export const GetGameID = (name: string) => {
  return parseInt(GamesDetails[name]["id"]);
};

export const GetGameLevelsToBeat = (name: string) => {
  return parseInt(GamesDetails[name]["levelsToBeat"]);
};
