package com.matchanalytics.controller;

import com.matchanalytics.entity.Match;
import com.matchanalytics.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class MatchController {
    
    @Autowired
    private MatchService matchService;
    
    @GetMapping("/api/match")
    public ResponseEntity<Match> getMatch() {
        Match match = matchService.getMatch();
        if (match == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(match);
    }
}
