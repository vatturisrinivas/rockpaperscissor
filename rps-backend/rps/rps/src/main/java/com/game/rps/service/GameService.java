package com.game.rps.service;

import java.util.concurrent.ThreadLocalRandom;

import org.springframework.stereotype.Service;

import com.game.rps.dto.GameResponse;
import com.game.rps.model.GameResult;
import com.game.rps.model.Move;

@Service
public class GameService implements GameLogic {

    public GameResponse play(Move playerChoice) {

        Move computerChoice = generateComputerMove();

        GameResult result = determineWinner(playerChoice, computerChoice);

        return new GameResponse(playerChoice, computerChoice, result);
    }

    private Move generateComputerMove() {

        Move[] moves = Move.values();

        int index = ThreadLocalRandom.current().nextInt(moves.length);

        return moves[index];
    }
}
