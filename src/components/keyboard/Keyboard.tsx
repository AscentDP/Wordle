import React from "react";
import { useGame } from "../../utils/GameContext";
import "./Keyboard.scss";

const Keyboard: React.FC = () => {
  const { state, handleKeyPress } = useGame();

  const keyboardRows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

  const handleKeyClick = (key: string) => {
    handleKeyPress(key);
  };

  return (
    <div className="keyboard">
      {keyboardRows.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.split("").map((key) => (
            <button
              key={key}
              className={`key ${state.usedLetters[key] || "default"}`}
              onClick={() => handleKeyClick(key)}
            >
              {key}
            </button>
          ))}
        </div>
      ))}

      <div className="keyboard-row">
        <button
          className="key special wide"
          onClick={() => handleKeyClick("ENTER")}
        >
          ENTER
        </button>
        <button
          className="key special wide"
          onClick={() => handleKeyClick("BACKSPACE")}
        >
          ⌫
        </button>
      </div>
    </div>
  );
};

export default Keyboard;
