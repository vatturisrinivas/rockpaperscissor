
import React, { useState } from "react";

import GameHeader from "./GameHeader";
import ScoreBoard from "./ScoreBoard";
import BattleArena from "./BattleArena";
import ChoiceButton from "./ChoiceButton";
import ResultPanel from "./ResultPanel";

import { playGame } from "../services/gameService";


function Game() {

    // GAME STATE

    const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);

    const [playerChoice, setPlayerChoice] = useState(null);
    const [computerChoice, setComputerChoice] = useState(null);

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    // HANDLE PLAYER MOVE

    async function handleChoice(choice) {

        if (loading) return;

        setLoading(true);
        setError("");

        setPlayerChoice(choice);
        setComputerChoice(null);
        setResult(null);

        try {

            const response = await playGame(choice);

            setPlayerChoice(response.playerChoice);
            setComputerChoice(response.computerChoice);
            setResult(response.result);


            // UPDATE SCORE

            if (response.result === "WIN") {

                setPlayerScore(previousScore => previousScore + 1);

            } else if (response.result === "LOSE") {

                setComputerScore(previousScore => previousScore + 1);

            }

        } catch (error) {

            setError("Unable to connect to the game server. Please try again.");

            setPlayerChoice(null);
            setComputerChoice(null);
            setResult(null);

        } finally {

            setLoading(false);

        }

    }


    // RESET GAME

    function resetGame() {

        setPlayerScore(0);
        setComputerScore(0);

        setPlayerChoice(null);
        setComputerChoice(null);

        setResult(null);
        setError("");

    }


    // RENDER UI

    return (

        <main className="game-page">

            <GameHeader />

            <section className="game-content">

                <ScoreBoard
                    playerScore={playerScore}
                    computerScore={computerScore}
                />


                <BattleArena
                    playerChoice={playerChoice}
                    computerChoice={computerChoice}
                    loading={loading}
                />


                <section className="choice-section">

                    <div className="choice-heading">
                        <h2>MAKE YOUR MOVE</h2>
                        <p>Choose your weapon to enter the battle</p>
                    </div>


                    <div className="choice-buttons">

                        <ChoiceButton
                            choice="ROCK"
                            onChoose={handleChoice}
                            disabled={loading}
                        />

                        <ChoiceButton
                            choice="PAPER"
                            onChoose={handleChoice}
                            disabled={loading}
                        />

                        <ChoiceButton
                            choice="SCISSORS"
                            onChoose={handleChoice}
                            disabled={loading}
                        />

                    </div>

                </section>


                <ResultPanel
                    result={result}
                    loading={loading}
                />


                {error && (

                    <p className="error-message">
                        {error}
                    </p>

                )}


                <button
                    className="reset-button"
                    onClick={resetGame}
                    disabled={loading}
                >
                    RESET GAME
                </button>

            </section>

        </main>

    );

}


export default Game;
