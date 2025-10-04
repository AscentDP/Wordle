// utils/GameType.ts
export type LetterState = "default" | "absent" | "present" | "correct";

export interface Letter {
  char: string;
  state: LetterState;
}

export type GameStatus = "playing" | "won" | "lost";

export interface GameState {
  targetWord: string;
  guesses: Letter[][];
  currentGuess: string;
  currentRow: number;
  gameStatus: GameStatus;
  usedLetters: Record<string, LetterState>;
}

export enum GameActionTypes {
  SET_TARGET_WORD = "SET_TARGET_WORD",
  ADD_LETTER = "ADD_LETTER",
  REMOVE_LETTER = "REMOVE_LETTER",
  SUBMIT_GUESS = "SUBMIT_GUESS",
  RESET_GAME = "RESET_GAME",
  UPDATE_GAME_STATUS = "UPDATE_GAME_STATUS",
}

export type GameAction =
  | { type: GameActionTypes.SET_TARGET_WORD; payload: string }
  | { type: GameActionTypes.ADD_LETTER; payload: string }
  | { type: GameActionTypes.REMOVE_LETTER }
  | { type: GameActionTypes.SUBMIT_GUESS }
  | { type: GameActionTypes.RESET_GAME }
  | { type: GameActionTypes.UPDATE_GAME_STATUS; payload: GameStatus };
