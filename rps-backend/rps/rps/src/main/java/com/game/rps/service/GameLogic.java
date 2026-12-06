package com.game.rps.service;

import com.game.rps.model.GameResult;
import com.game.rps.model.Move;

public interface GameLogic {

    default GameResult determineWinner(Move player, Move computer) {

        if (player == computer) {
            return GameResult.DRAW;
        }

        if ((player == Move.ROCK && computer == Move.SCISSORS) ||
            (player == Move.PAPER && computer == Move.ROCK) ||
            (player == Move.SCISSORS && computer == Move.PAPER)) {

            return GameResult.WIN;
        }

        return GameResult.LOSE;
    }
}
