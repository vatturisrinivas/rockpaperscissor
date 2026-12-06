
package com.game.rps.dto;

import com.game.rps.model.GameResult;
import com.game.rps.model.Move;
public class GameResponse {

    private Move playerChoice;
    private Move computerChoice;
    private GameResult result;

    public GameResponse(Move playerChoice, Move computerChoice, GameResult result) {
        this.playerChoice = playerChoice;
        this.computerChoice = computerChoice;
        this.result = result;
    }

    public Move getPlayerChoice() {
        return playerChoice;
    }

    public Move getComputerChoice() {
        return computerChoice;
    }

    public GameResult getResult() {
        return result;
    }
}
