import { useState } from "react";
import "./App.css";

function App() {
  const choices = [
    { name: "Rock", emoji: "✊" },
    { name: "Paper", emoji: "📄" },
    { name: "Scissors", emoji: "✂️" },
  ];

  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("Make Your Move!");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const playGame = (choice) => {
    const randomChoice =
      choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setComputerChoice(randomChoice);

    if (choice.name === randomChoice.name) {
      setResult("It's a Draw!");
    } else if (
      (choice.name === "Rock" && randomChoice.name === "Scissors") ||
      (choice.name === "Paper" && randomChoice.name === "Rock") ||
      (choice.name === "Scissors" && randomChoice.name === "Paper")
    ) {
      setResult("You Win! 🎉");
      setPlayerScore((prev) => prev + 1);
    } else {
      setResult("Computer Wins!");
      setComputerScore((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("Make Your Move!");
    setPlayerScore(0);
    setComputerScore(0);
  };

  return (
    <div className="app">
      <div className="game-container">
        <header className="header">
          <span className="game-icon">🎮</span>
          <p className="subtitle">THE ULTIMATE GAME</p>
          <h1>Rock Paper Scissors</h1>
          <p className="description">
            Choose your move and beat the computer!
          </p>
        </header>

        <div className="score-board">
          <div className="score-card">
            <span>👤 YOU</span>
            <h2>{playerScore}</h2>
          </div>

          <div className="vs">VS</div>

          <div className="score-card">
            <span>🤖 COMPUTER</span>
            <h2>{computerScore}</h2>
          </div>
        </div>

        <div className="battle-area">
          <div className="player-choice">
            <span>YOUR CHOICE</span>
            <div className="choice-display">
              {playerChoice ? playerChoice.emoji : "❔"}
            </div>
            <h3>{playerChoice ? playerChoice.name : "Waiting..."}</h3>
          </div>

          <div className="battle-vs">VS</div>

          <div className="player-choice">
            <span>COMPUTER CHOICE</span>
            <div className="choice-display">
              {computerChoice ? computerChoice.emoji : "❔"}
            </div>
            <h3>{computerChoice ? computerChoice.name : "Waiting..."}</h3>
          </div>
        </div>

        <div className="result-box">
          <p>GAME RESULT</p>
          <h2>{result}</h2>
        </div>

        <div className="move-section">
          <h3>Make Your Move</h3>
          <div className="move-buttons">
            {choices.map((choice) => (
              <button
                key={choice.name}
                className="move-btn"
                onClick={() => playGame(choice)}>
                <span>{choice.emoji}</span>
                {choice.name}
              </button>
            ))}
          </div>
        </div>

        <button className="reset-btn" onClick={resetGame}>
          ↻ Reset Game
        </button>

        <footer>Made with 💜 using React JS</footer>
      </div>
    </div>
  );
}

export default App;