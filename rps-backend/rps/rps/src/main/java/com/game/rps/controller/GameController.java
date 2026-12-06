package com.game.rps.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.game.rps.dto.GameRequest;
import com.game.rps.dto.GameResponse;
import com.game.rps.service.GameService;

@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://rockpaperscissor-zeta-six.vercel.app"
	})
@RestController
@RequestMapping("/api/game")
public class GameController {

    private final GameService gameService;

    @Autowired
    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    @PostMapping("/play")
    public GameResponse playGame(@RequestBody GameRequest request) {

        return gameService.play(request.getPlayerChoice());
    }
}
