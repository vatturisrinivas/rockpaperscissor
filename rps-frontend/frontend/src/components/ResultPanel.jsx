
import React from "react";

function ResultPanel({ result, loading }) {

    const resultDetails = {
        WIN: {
            title: "YOU WIN!",
            description: "Great move. You defeated the computer.",
            className: "win"
        },

        LOSE: {
            title: "YOU LOSE!",
            description: "The computer got the better of you.",
            className: "lose"
        },

        DRAW: {
            title: "IT'S A DRAW!",
            description: "Both players made the same move.",
            className: "draw"
        }
    };

    const currentResult = resultDetails[result];

    return (

        <section className={`result-panel ${currentResult ? currentResult.className : ""}`}>

            <div className="result-indicator">
                <span></span>
                ROUND RESULT
            </div>

            <h2>
                {loading
                    ? "BATTLE IN PROGRESS..."
                    : currentResult
                        ? currentResult.title
                        : "READY TO BATTLE?"
                }
            </h2>

            <p>
                {loading
                    ? "The computer is choosing its move."
                    : currentResult
                        ? currentResult.description
                        : "Choose your move to start the game."
                }
            </p>

        </section>

    );

}

export default ResultPanel;
