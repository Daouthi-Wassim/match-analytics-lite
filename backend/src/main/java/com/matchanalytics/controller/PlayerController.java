package com.matchanalytics.controller;

import com.matchanalytics.dto.PlayerStatsDTO;
import com.matchanalytics.service.PlayerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class PlayerController {
    
    @Autowired
    private PlayerService playerService;
    
    @GetMapping("/api/player/{id}")
    public ResponseEntity<PlayerStatsDTO> getPlayerStats(@PathVariable Long id) {
        PlayerStatsDTO playerStats = playerService.getPlayerStats(id);
        if (playerStats == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(playerStats);
    }
}
