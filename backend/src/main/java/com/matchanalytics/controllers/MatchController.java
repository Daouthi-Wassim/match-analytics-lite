package com.matchanalytics.controllers;

import com.matchanalytics.dto.MatchDTO;
import com.matchanalytics.dto.EventDTO;
import com.matchanalytics.dto.PlayerStatsDTO;
import com.matchanalytics.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MatchController {

    @Autowired
    private MatchService matchService;

    // Required endpoint: GET /api/match → returns a single match JSON (players + events)
    @GetMapping("/match")
    public ResponseEntity<MatchDTO> getMatch() {
        try {
            // For now, return the first match (ID=1) as per requirements
            return ResponseEntity.ok(matchService.getMatch(1L));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Required endpoint: POST /api/event → add an event (goal, pass, tackle)
    @PostMapping("/event")
    public ResponseEntity<EventDTO> addEvent(@RequestBody EventDTO eventDTO) {
        try {
            if (eventDTO.getPlayerId() == null) {
                return ResponseEntity.badRequest().body(new EventDTO());
            }
            // Set default values if not provided
            if (eventDTO.getTimestamp() == null) {
                eventDTO.setTimestamp(LocalDateTime.now());
            }
            EventDTO createdEvent = matchService.addEvent(eventDTO);
            return ResponseEntity.ok(createdEvent);
        } catch (RuntimeException e) {
            EventDTO errorDTO = new EventDTO();
            return ResponseEntity.badRequest().body(errorDTO);
        }
    }

    // Required endpoint: GET /api/player/{id} → return player summary (goals, assists, formRating)
    @GetMapping("/player/{id}")
    public ResponseEntity<PlayerStatsDTO> getPlayerStats(@PathVariable Long id) {
        try {
            PlayerStatsDTO playerStats = matchService.getPlayerStats(id);
            return ResponseEntity.ok(playerStats);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Keep existing endpoints for backward compatibility
    @GetMapping("/matches")
    public List<MatchDTO> getAllMatches() {
        return matchService.getAllMatches();
    }

    @GetMapping("/matches/{id}")
    public ResponseEntity<MatchDTO> getMatchById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(matchService.getMatch(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/matches")
    public MatchDTO createMatch(@RequestBody MatchDTO match) {
        return matchService.createMatch(match);
    }

    @PutMapping("/matches/{id}")
    public ResponseEntity<MatchDTO> updateMatch(@PathVariable Long id, @RequestBody MatchDTO match) {
        try {
            return ResponseEntity.ok(matchService.updateMatch(id, match));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/matches/{id}")
    public ResponseEntity<Void> deleteMatch(@PathVariable Long id) {
        try {
            matchService.deleteMatch(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}