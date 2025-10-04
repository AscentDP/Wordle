// components/GameOverModal.tsx
import React from "react";
import { useGame } from "../../utils/GameContext";
import "./GameOverModal.scss";

const GameOverModal: React.FC = () => {
  const { state, resetGame } = useGame();

  if (state.gameStatus === "playing") {
    return null;
  }

  const isWon = state.gameStatus === "won";
  const attemptsUsed = isWon ? state.currentRow + 1 : 6;
  const maxAttempts = 6;

  // Статистика
  const letterStats = {
    correct: Object.values(state.usedLetters).filter(
      (state) => state === "correct"
    ).length,
    present: Object.values(state.usedLetters).filter(
      (state) => state === "present"
    ).length,
    absent: Object.values(state.usedLetters).filter(
      (state) => state === "absent"
    ).length,
  };

  // Звёзды
  const getStarRating = () => {
    if (!isWon) return 0;
    const efficiency = (maxAttempts - attemptsUsed + 1) / maxAttempts;
    return Math.ceil(efficiency * 5);
  };

  const starRating = getStarRating();

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{isWon ? " Congratulations! " : " Ooops... "}</h2>
        </div>

        <div className="modal-body">
          <div className="result-info">
            <p className="target-word">
              The word was:{" "}
              <span className="word-highlight">{state.targetWord}</span>
            </p>

            {/* Звёзды */}
            {isWon && (
              <div className="efficiency-rating">
                <div className="rating-header">
                  <span>Efficiency Rating</span>
                </div>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${star <= starRating ? "active" : ""}`}
                    >
                      {star <= starRating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <div className="rating-description">
                  {starRating === 5 && "Perfect! Genius! 🧠"}
                  {starRating === 4 && "Excellent! 🎯"}
                  {starRating === 3 && "Great job! 👍"}
                  {starRating === 2 && "Good effort! 😊"}
                  {starRating === 1 && "Close one! 🎉"}
                </div>
              </div>
            )}

            {/* Статистика */}
            <div className="letter-stats">
              <div className="letter-stats-grid">
                <div className="letter-stat correct">
                  <span className="letter-stat-icon">✓</span>
                  <div className="letter-stat-info">
                    <div className="letter-stat-count">
                      {letterStats.correct}
                    </div>
                    <div className="letter-stat-label">Correct</div>
                  </div>
                </div>
                <div className="letter-stat present">
                  <span className="letter-stat-icon">!</span>
                  <div className="letter-stat-info">
                    <div className="letter-stat-count">
                      {letterStats.present}
                    </div>
                    <div className="letter-stat-label">Present</div>
                  </div>
                </div>
                <div className="letter-stat absent">
                  <span className="letter-stat-icon">✗</span>
                  <div className="letter-stat-info">
                    <div className="letter-stat-count">
                      {letterStats.absent}
                    </div>
                    <div className="letter-stat-label">Absent</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="additional-info">
              <div className="info-item">
                <span className="info-label">Accuracy:</span>
                <span className="info-value">
                  {Math.round(
                    (letterStats.correct / state.targetWord.length) * 100
                  )}
                  %
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Letters Found:</span>
                <span className="info-value">
                  {letterStats.correct + letterStats.present}/
                  {state.targetWord.length}
                </span>
              </div>
            </div>

            {!isWon && (
              <div className="encouragement">
                <p>Every expert was once a beginner. Try again! 🌟</p>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="play-again-btn" onClick={resetGame}>
            🎮 Play Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
