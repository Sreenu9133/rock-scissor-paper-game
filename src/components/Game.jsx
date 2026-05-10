import React, { useState } from 'react';
import { choices, getComputerChoice, determineWinner } from './GameLogic';
import './game.css';

const Game = () => {
    const [userWins, setUserWins] = useState(0);
    const [aiWins, setAiWins] = useState(0);
    const [userChoice, setUserChoice] = useState(null);
    const [compChoice, setCompChoice] = useState(null);
    const [roundResult, setRoundResult] = useState("First to 10 wins the Trophy!");
    const [finalWinner, setFinalWinner] = useState(null);

    const playGame = (choice) => {
        if (finalWinner) return;

        const comp = getComputerChoice();
        const winner = determineWinner(choice, comp);

        setUserChoice(choice);
        setCompChoice(comp);

        if (winner === "User") {
            const newScore = userWins + 1;
            setUserWins(newScore);
            setRoundResult("You won this round! 🔥");
            if (newScore === 10) setFinalWinner("User");
        } else if (winner === "AI") {
            const newScore = aiWins + 1;
            setAiWins(newScore);
            setRoundResult("AI won this round! 🤖");
            if (newScore === 10) setFinalWinner("AI");
        } else {
            setRoundResult("It's a Tie! 🤝");
        }
    };

    const resetGame = () => {
        setUserWins(0);
        setAiWins(0);
        setFinalWinner(null);
        setRoundResult("New Match Started!");
        setUserChoice(null);
        setCompChoice(null);
    };

    return (
        <div className="game-container">
            <h1 className="tournament-title">Arena: First to 10</h1>

            <div className="scoreboard">
                <div className="score-card user">
                    <p>YOU</p>
                    <h2>{userWins}</h2>
                </div>
                <div className="vs">VS</div>
                <div className="score-card ai">
                    <p>AI</p>
                    <h2>{aiWins}</h2>
                </div>
            </div>

            {!finalWinner ? (
                <>
                    <div className="battle-field">
                        <div className="choice-box">Your Move: {userChoice || "-"}</div>
                        <div className="choice-box">AI Move: {compChoice || "-"}</div>
                    </div>
                    <h2 className="round-status">{roundResult}</h2>
                    <div className="btn-group">
                        {choices.map((c) => (
                            <button key={c} className="weapon-btn" onClick={() => playGame(c)}>{c}</button>
                        ))}
                    </div>
                </>
            ) : (
                <div className="final-screen">
                    <h1 className="winner-announcement">
                        {finalWinner === "User" ? "🏆 YOU ARE THE CHAMPION! 🏆" : "💀 AI CONQUERED THE ARENA! 💀"}
                    </h1>
                    <button className="reset-btn" onClick={resetGame}>PLAY AGAIN</button>
                </div>
            )}
        </div>
    );
};

export default Game;