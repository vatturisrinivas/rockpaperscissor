
import React from "react";

function GameHeader() {

    return (

        <header className="game-header">

            <div className="header-top">

                <div className="game-logo">
                    <span className="logo-symbol">R</span>
                    <span className="logo-name">RPS<span>ARENA</span></span>
                </div>

                <div className="game-status">
                    <span className="status-dot"></span>
                    ARCADE MODE
                </div>

            </div>

            <div className="header-content">

                <p className="header-label">
                    THE ULTIMATE HAND BATTLE
                </p>

                <h1>
                    ROCK <span>PAPER</span>
                    <br />
                    SCISSORS
                </h1>

                <p className="header-description">
                    Three moves. One winner. Endless battles.
                </p>

            </div>

        </header>

    );

}

export default GameHeader;
