import React, { useState, useEffect } from "react";
import { Letter } from "../../utils/GameType";
import "./Cell.scss";

interface CellProps {
  letter: Letter;
  rowIndex: number;
  cellIndex: number;
  isCurrentRow: boolean;
  currentGuess: string;
}

const Cell: React.FC<CellProps> = ({
  letter,
  rowIndex,
  cellIndex,
  isCurrentRow,
  currentGuess,
}) => {
  const [prevChar, setPrevChar] = useState("");
  const [animation, setAnimation] = useState("");

  const showChar = isCurrentRow && cellIndex < currentGuess.length;
  const isActive = isCurrentRow && cellIndex === currentGuess.length;
  const currentChar = showChar ? currentGuess[cellIndex] : letter.char;

  useEffect(() => {
    if (currentChar && !prevChar) {
      setAnimation("slide-in");
    } else if (!currentChar && prevChar) {
      setAnimation("slide-out");
    } else if (currentChar && prevChar && currentChar !== prevChar) {
      setAnimation("slide-in");
    }

    setPrevChar(currentChar || "");
  }, [currentChar, prevChar, animation]);

  return (
    <div
      className={`cell ${letter.state} ${isActive ? "active" : ""}`}
      data-testid={`cell-${rowIndex}-${cellIndex}`}
    >
      {currentChar && (
        <div className={`letter ${animation}`}>{currentChar}</div>
      )}
    </div>
  );
};

export default Cell;
