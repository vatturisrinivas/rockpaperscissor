package com.game.rps.dto;

import com.game.rps.model.Move;

public class GameRequest {

    private Move playerChoice;

    public Move getPlayerChoice() {
        return playerChoice;
    }

    public void setPlayerChoice(Move playerChoice) {
        this.playerChoice = playerChoice;
    }
}
