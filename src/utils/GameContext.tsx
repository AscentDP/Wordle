import { createContext, useContext } from "react";
import type { GameState } from "./GameType";

interface GameContextType {
  state: GameState;
  handleKeyPress: (key: string) => void;
  resetGame: () => void;
}

export const GameContext = createContext<GameContextType | undefined>(
  undefined
);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};
