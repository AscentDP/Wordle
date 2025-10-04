import React from "react";
import { GameProvider } from "../utils/GameProvider";
import GameBoard from "../components/gameBoard/GameBoard";
import Keyboard from "../components/keyboard/Keyboard";
import GameOverModal from "../components/gameOverModal/GameOverModal";
import "./App.scss";
import "./styles/index.scss";

const App: React.FC = () => {
  return (
    <GameProvider>
      <div className="wordle-app">
        <h1 className="app-title">WORDLE</h1>
        <div className="game-content">
          <div className="game-board-container">
            <GameBoard />
          </div>
          <div className="keyboard-container">
            <Keyboard />
          </div>
        </div>
        <GameOverModal />
      </div>
    </GameProvider>
  );
};

export default App;
