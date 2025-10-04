// utils/GameReducer.ts
import {
  GameState,
  GameAction,
  GameActionTypes,
  LetterState,
  Letter,
} from "./GameType";
import { WORD_LENGTH, MAX_ATTEMPTS } from "./GameSettings";

export const initialState: GameState = {
  targetWord: "",
  guesses: Array.from({ length: MAX_ATTEMPTS }, () =>
    Array.from({ length: WORD_LENGTH }, () => ({
      char: "",
      state: "default",
    }))
  ),
  currentGuess: "",
  currentRow: 0,
  gameStatus: "playing",
  usedLetters: {},
};

// Вспомогательные функции
const checkGuess = (
  currentGuess: string,
  targetWord: string,
  guesses: Letter[][],
  currentRow: number
): Letter[][] => {
  const newGuesses = [...guesses];
  const targetLetters = targetWord.split("");
  const guessLetters = currentGuess.split("");
  const newLetterStates: LetterState[] = Array(WORD_LENGTH).fill("absent");
  const targetLetterCount: Record<string, number> = {};

  // Подсчет букв в загаданном слове
  for (let letter of targetLetters) {
    targetLetterCount[letter] = (targetLetterCount[letter] || 0) + 1;
  }

  // Проверка правильных позиций
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      newLetterStates[i] = "correct";
      targetLetterCount[guessLetters[i]]--;
    }
  }

  // Проверка присутствующих букв
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (
      newLetterStates[i] !== "correct" &&
      targetLetters.includes(guessLetters[i]) &&
      targetLetterCount[guessLetters[i]] > 0
    ) {
      newLetterStates[i] = "present";
      targetLetterCount[guessLetters[i]]--;
    }
  }

  newGuesses[currentRow] = guessLetters.map((char, i) => ({
    char,
    state: newLetterStates[i],
  }));

  return newGuesses;
};

const updateUsedLetters = (
  currentGuess: string,
  guessRow: Letter[],
  usedLetters: Record<string, LetterState>
): Record<string, LetterState> => {
  const newUsedLetters = { ...usedLetters };
  const guessLetters = currentGuess.split("");

  guessLetters.forEach((char, i) => {
    if (!newUsedLetters[char] || newUsedLetters[char] === "absent") {
      newUsedLetters[char] = guessRow[i].state;
    } else if (
      newUsedLetters[char] === "present" &&
      guessRow[i].state === "correct"
    ) {
      newUsedLetters[char] = "correct";
    }
  });

  return newUsedLetters;
};

export const gameReducer = (
  state: GameState,
  action: GameAction
): GameState => {
  switch (action.type) {
    case GameActionTypes.SET_TARGET_WORD:
      return { ...state, targetWord: action.payload };

    case GameActionTypes.ADD_LETTER:
      return {
        ...state,
        currentGuess: state.currentGuess + action.payload,
      };

    case GameActionTypes.REMOVE_LETTER:
      return {
        ...state,
        currentGuess: state.currentGuess.slice(0, -1),
      };

    case GameActionTypes.SUBMIT_GUESS:
      if (state.currentGuess.length !== WORD_LENGTH) {
        return state;
      }

      const newGuesses = checkGuess(
        state.currentGuess,
        state.targetWord,
        state.guesses,
        state.currentRow
      );
      const newUsedLetters = updateUsedLetters(
        state.currentGuess,
        newGuesses[state.currentRow],
        state.usedLetters
      );

      const isWon = state.currentGuess === state.targetWord;
      const isLost = !isWon && state.currentRow === MAX_ATTEMPTS - 1;
      const newGameStatus = isWon ? "won" : isLost ? "lost" : "playing";

      return {
        ...state,
        guesses: newGuesses,
        usedLetters: newUsedLetters,
        currentGuess: newGameStatus === "playing" ? "" : state.currentGuess,
        currentRow:
          newGameStatus === "playing" ? state.currentRow + 1 : state.currentRow,
        gameStatus: newGameStatus,
      };

    case GameActionTypes.RESET_GAME:
      return {
        ...initialState,
        targetWord: state.targetWord,
      };

    default:
      return state;
  }
};
