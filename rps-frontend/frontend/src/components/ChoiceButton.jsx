
import React from "react";

function ChoiceButton({ choice, onChoose, disabled }) {

    const moveDetails = {
        ROCK: {
            icon: "✊",
            description: "THE POWER MOVE",
            className: "rock"
        },

        PAPER: {
            icon: "✋",
            description: "THE DEFENDER",
            className: "paper"
        },

        SCISSORS: {
            icon: "✌️",
            description: "THE CUTTER",
            className: "scissors"
        }
    };

    const move = moveDetails[choice];

    return (

        <button
            className={`choice-button ${move.className}`}
            onClick={() => onChoose(choice)}
            disabled={disabled}
        >

            <span className="choice-icon">
                {move.icon}
            </span>

            <span className="choice-name">
                {choice}
            </span>

            <span className="choice-description">
                {move.description}
            </span>

        </button>

    );

}

export default ChoiceButton;
