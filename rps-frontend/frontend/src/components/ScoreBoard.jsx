
import React from "react";

function ScoreBoard({ playerScore = 0, computerScore = 0 }) {

    return (

        <section className="scoreboard">

            <div className="score-card player-card">

                <div className="score-label">
                    <span className="player-indicator"></span>
                    PLAYER 01
                </div>

                <div className="score-value">
                    {String(playerScore).padStart(2, "0")}
                </div>

                <div className="score-caption">
                    YOU
                </div>

            </div>


            <div className="versus">

                <span>VS</span>

            </div>


            <div className="score-card computer-card">

                <div className="score-label">
                    <span className="computer-indicator"></span>
                    CPU PLAYER
                </div>

                <div className="score-value">
                    {String(computerScore).padStart(2, "0")}
                </div>

                <div className="score-caption">
                    COMPUTER
                </div>

            </div>

        </section>

    );

}

export default ScoreBoard;
