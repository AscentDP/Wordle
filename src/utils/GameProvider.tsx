import React, { useCallback, useReducer, useEffect } from "react";
import { gameReducer, initialState } from "./GameReducer";
import { GameActionTypes } from "./GameType";
import { WORDS } from "./GameSettings";
import type { GameState } from "./GameType";
import { GameContext } from "./GameContext";

interface GameProviderProps {
  children: React.ReactNode;
}

// Выносим функцию проверки слов наружу, чтобы она была доступна
const isValidWord = (word: string): boolean => {
  return WORDS.includes(word.toUpperCase());
};

// Функция для получения буквы по физическому расположению (QWERTY)
const getPhysicalKey = (code: string): string | null => {
  const physicalMap: Record<string, string> = {
    KeyQ: "Q",
    KeyW: "W",
    KeyE: "E",
    KeyR: "R",
    KeyT: "T",
    KeyY: "Y",
    KeyU: "U",
    KeyI: "I",
    KeyO: "O",
    KeyP: "P",
    KeyA: "A",
    KeyS: "S",
    KeyD: "D",
    KeyF: "F",
    KeyG: "G",
    KeyH: "H",
    KeyJ: "J",
    KeyK: "K",
    KeyL: "L",
    KeyZ: "Z",
    KeyX: "X",
    KeyC: "C",
    KeyV: "V",
    KeyB: "B",
    KeyN: "N",
    KeyM: "M",
  };

  return physicalMap[code] || null;
};

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Выбор случайного слова
  const initializeGame = useCallback(() => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    dispatch({ type: GameActionTypes.SET_TARGET_WORD, payload: randomWord });
  }, []);

  // Инициализация игры
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (state.gameStatus !== "playing") return;

      if (key === "ENTER") {
        if (state.currentGuess.length === 5) {
          // Проверяем, есть ли слово в списке допустимых слов
          if (isValidWord(state.currentGuess)) {
            dispatch({ type: GameActionTypes.SUBMIT_GUESS });
          } else {
            // Анимация для недопустимого слова
            const row = document.querySelector(
              `.row:nth-child(${state.currentRow + 1})`
            );
            row?.classList.add("shake");
            setTimeout(() => row?.classList.remove("shake"), 500);
          }
        } else {
          // Анимация для незаполненной строки
          const row = document.querySelector(
            `.row:nth-child(${state.currentRow + 1})`
          );
          row?.classList.add("shake");
          setTimeout(() => row?.classList.remove("shake"), 500);
        }
      } else if (key === "BACKSPACE") {
        dispatch({ type: GameActionTypes.REMOVE_LETTER });
      } else if (
        /[A-Z]/.test(key) && // Только английские буквы
        state.currentGuess.length < 5
      ) {
        dispatch({ type: GameActionTypes.ADD_LETTER, payload: key });
      }
    },
    [
      state.gameStatus,
      state.currentGuess.length,
      state.currentRow,
      state.currentGuess,
    ]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        handleKeyPress("ENTER");
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleKeyPress("BACKSPACE");
      } else {
        const physicalKey = getPhysicalKey(e.code);
        if (physicalKey && /[A-Z]/.test(physicalKey)) {
          e.preventDefault();
          handleKeyPress(physicalKey);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyPress]);

  const resetGame = useCallback(() => {
    dispatch({ type: GameActionTypes.RESET_GAME });
    initializeGame();
  }, [initializeGame]);

  const value = {
    state,
    handleKeyPress,
    resetGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
