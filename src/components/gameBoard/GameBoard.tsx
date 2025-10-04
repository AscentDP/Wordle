import React from "react";
import { useGame } from "../../utils/GameContext";
import Cell from "../cell/Cell";
import "./GameBoard.scss";

const GameBoard: React.FC = () => {
  const { state } = useGame();

  return (
    <div className="game-container">
      <div className="grid">
        {state.guesses.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`row ${
              rowIndex === state.currentRow ? "current-row" : ""
            }`}
          >
            {row.map((letter, cellIndex) => (
              <Cell
                key={cellIndex}
                letter={letter}
                rowIndex={rowIndex}
                cellIndex={cellIndex}
                isCurrentRow={rowIndex === state.currentRow}
                currentGuess={state.currentGuess}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
