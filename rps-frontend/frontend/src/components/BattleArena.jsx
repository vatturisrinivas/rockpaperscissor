
import React from "react";

function BattleArena({ playerChoice, computerChoice, loading }) {

    const icons = {
        ROCK: "✊",
        PAPER: "✋",
        SCISSORS: "✌️"
    };

    return (

        <section className="battle-arena">

            <div className="arena-heading">
                <span></span>
                BATTLE ARENA
                <span></span>
            </div>


            <div className="battle-content">

                {/* PLAYER SIDE */}

                <div className="fighter player-fighter">

                    <div className="fighter-label">
                        YOUR MOVE
                    </div>

                    <div className="fighter-icon">
                        {playerChoice ? icons[playerChoice] : "?"}
                    </div>

                    <div className="fighter-choice">
                        {playerChoice || "WAITING"}
                    </div>

                </div>


                {/* VS SECTION */}

                <div className="battle-versus">
                    <span>VS</span>
                </div>


                {/* COMPUTER SIDE */}

                <div className="fighter computer-fighter">

                    <div className="fighter-label">
                        COMPUTER MOVE
                    </div>

                    <div className={`fighter-icon ${loading ? "thinking" : ""}`}>
                        {loading
                            ? "..."
                            : computerChoice
                                ? icons[computerChoice]
                                : "?"
                        }
                    </div>

                    <div className="fighter-choice">
                        {loading
                            ? "THINKING"
                            : computerChoice || "WAITING"
                        }
                    </div>

                </div>

            </div>

        </section>

    );

}

export default BattleArena;
