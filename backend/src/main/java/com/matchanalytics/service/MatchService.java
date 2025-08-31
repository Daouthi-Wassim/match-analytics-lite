package com.matchanalytics.service;

import com.matchanalytics.dto.MatchDTO;
import com.matchanalytics.dto.PlayerStatsDTO;
import com.matchanalytics.dto.EventDTO;
import com.matchanalytics.entity.Match;
import com.matchanalytics.entity.Player;
import com.matchanalytics.entity.Event;
import com.matchanalytics.repository.MatchRepository;
import com.matchanalytics.repository.PlayerRepository;
import com.matchanalytics.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class MatchService {
    
    @Autowired
    private MatchRepository matchRepository;
    
    @Autowired
    private PlayerRepository playerRepository;
    
    @Autowired
    private EventRepository eventRepository;
    
    public List<MatchDTO> getAllMatches() {
        return matchRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    public MatchDTO getMatch(Long id) {
        Match match = matchRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Match not found"));
        return convertToDTO(match);
    }
    
    public MatchDTO createMatch(MatchDTO matchDTO) {
        Match match = new Match();
        updateMatchFromDTO(match, matchDTO);
        match = matchRepository.save(match);
        return convertToDTO(match);
    }
    
    public MatchDTO updateMatch(Long id, MatchDTO matchDTO) {
        Match match = matchRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Match not found"));
        updateMatchFromDTO(match, matchDTO);
        match = matchRepository.save(match);
        return convertToDTO(match);
    }

    public void deleteMatch(Long id) {
        Match match = matchRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Match not found"));
        // Delete all associated events first
        eventRepository.deleteAll(match.getEvents());
        // Delete the match
        matchRepository.delete(match);
    }
    
    public EventDTO addEvent(EventDTO eventDTO) {
        if (eventDTO == null) {
            throw new RuntimeException("Event data cannot be null");
        }
        if (eventDTO.getType() == null || eventDTO.getType().trim().isEmpty()) {
            throw new RuntimeException("Event type is required");
        }
        if (eventDTO.getMinute() == null) {
            throw new RuntimeException("Event minute is required");
        }
        if (eventDTO.getPlayerId() == null) {
            throw new RuntimeException("Player ID is required");
        }

        // Find player first to validate existence
        Player player = playerRepository.findById(eventDTO.getPlayerId())
            .orElseThrow(() -> new RuntimeException("Player not found with ID: " + eventDTO.getPlayerId()));

        Event event = new Event();
        event.setType(eventDTO.getType().toUpperCase());
        event.setMinute(eventDTO.getMinute());
        event.setDescription(eventDTO.getDescription());
        event.setPositionX(eventDTO.getPositionX());
        event.setPositionY(eventDTO.getPositionY());
        event.setTimestamp(eventDTO.getTimestamp() != null ? eventDTO.getTimestamp() : LocalDateTime.now());
        event.setMeta(eventDTO.getMeta());
        event.setPlayerId(player.getId());
        
        // Find the player and match
        Player player = playerRepository.findById(eventDTO.getPlayerId())
            .orElseThrow(() -> new RuntimeException("Player not found"));
        Match match = matchRepository.findById(1L) // For now, hardcode to match ID 1
            .orElseThrow(() -> new RuntimeException("Match not found"));
        
        event.setPlayerId(eventDTO.getPlayerId());
        event.setMatch(match);
        
        // Update player stats based on event type
        updatePlayerStatsFromEvent(player, eventDTO);
        
        event = eventRepository.save(event);
        playerRepository.save(player);
        
        return convertToEventDTO(event);
    }
    
    public PlayerStatsDTO getPlayerStats(Long playerId) {
        Player player = playerRepository.findById(playerId)
            .orElseThrow(() -> new RuntimeException("Player not found"));
        return convertToPlayerStatsDTO(player);
    }
    
    private void updatePlayerStatsFromEvent(Player player, EventDTO eventDTO) {
        switch (eventDTO.getType().toUpperCase()) {
            case "GOAL":
                player.setGoals(player.getGoals() + 1);
                // Check for assist in meta data
                if (eventDTO.getMeta() != null && eventDTO.getMeta().contains("assistId")) {
                    // Parse assistId from meta and update assist count
                    // For simplicity, assuming meta is JSON-like: {"assistId": 2}
                    try {
                        String meta = eventDTO.getMeta();
                        if (meta.contains("assistId")) {
                            String assistIdStr = meta.replaceAll(".*\"assistId\"\\s*:\\s*(\\d+).*", "$1");
                            Long assistId = Long.parseLong(assistIdStr);
                            Player assistPlayer = playerRepository.findById(assistId).orElse(null);
                            if (assistPlayer != null) {
                                assistPlayer.setAssists(assistPlayer.getAssists() + 1);
                                playerRepository.save(assistPlayer);
                            }
                        }
                    } catch (Exception e) {
                        // Log error but don't fail the event creation
                        System.err.println("Error parsing assist from meta: " + e.getMessage());
                    }
                }
                break;
            case "SHOT":
                player.setShots(player.getShots() + 1);
                break;
            case "TACKLE":
                player.setTackles(player.getTackles() + 1);
                break;
            case "PASS":
                player.setPasses(player.getPasses() + 1);
                break;
        }
    }
    
    private void updateMatchFromDTO(Match match, MatchDTO dto) {
        match.setHomeTeam(dto.getHomeTeam());
        match.setAwayTeam(dto.getAwayTeam());
        match.setDate(dto.getDate()); // Updated to use getDate()
        match.setHomeScore(dto.getHomeScore());
        match.setAwayScore(dto.getAwayScore());
        match.setStatus(dto.getStatus());
    }
    
    private MatchDTO convertToDTO(Match match) {
        MatchDTO dto = new MatchDTO();
        dto.setId(match.getId());
        dto.setHomeTeam(match.getHomeTeam());
        dto.setAwayTeam(match.getAwayTeam());
        dto.setDate(match.getDate()); // Updated to use setDate()
        dto.setHomeScore(match.getHomeScore());
        dto.setAwayScore(match.getAwayScore());
        dto.setStatus(match.getStatus());
        
        List<PlayerStatsDTO> playerStats = match.getPlayers().stream()
            .map(this::convertToPlayerStatsDTO)
            .collect(Collectors.toList());
        dto.setPlayers(playerStats);
        
        List<EventDTO> events = match.getEvents().stream()
            .map(this::convertToEventDTO)
            .collect(Collectors.toList());
        dto.setEvents(events);
        
        return dto;
    }
    
    private PlayerStatsDTO convertToPlayerStatsDTO(Player player) {
        // Calculate form rating before conversion
        player.calculateFormRating();
        
        PlayerStatsDTO dto = new PlayerStatsDTO();
        dto.setId(player.getId());
        dto.setName(player.getName());
        dto.setPosition(player.getPosition());
        dto.setTeam(player.getTeam());
        dto.setJerseyNumber(player.getJerseyNumber());
        dto.setRating(player.getRating());
        dto.setFormRating(player.getFormRating());
        dto.setGoals(player.getGoals());
        dto.setAssists(player.getAssists());
        dto.setPasses(player.getPasses());
        dto.setTackles(player.getTackles());
        dto.setShots(player.getShots());
        return dto;
    }
    
    private EventDTO convertToEventDTO(Event event) {
        EventDTO dto = new EventDTO();
        dto.setId(event.getId());
        dto.setType(event.getType());
        dto.setMinute(event.getMinute());
        dto.setDescription(event.getDescription());
        dto.setPositionX(event.getPositionX());
        dto.setPositionY(event.getPositionY());
        dto.setTimestamp(event.getTimestamp());
        dto.setMeta(event.getMeta());
        dto.setPlayerId(event.getPlayerId());
        // Get player name from player repository
        Player player = playerRepository.findById(event.getPlayerId()).orElse(null);
        dto.setPlayerName(player != null ? player.getName() : "Unknown Player");
        return dto;
    }
}
