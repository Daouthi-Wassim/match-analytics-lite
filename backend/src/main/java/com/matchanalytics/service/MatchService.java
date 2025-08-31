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
    
    private void updateMatchFromDTO(Match match, MatchDTO dto) {
        match.setHomeTeam(dto.getHomeTeam());
        match.setAwayTeam(dto.getAwayTeam());
        match.setMatchDate(dto.getMatchDate());
        match.setHomeScore(dto.getHomeScore());
        match.setAwayScore(dto.getAwayScore());
        match.setStatus(dto.getStatus());
    }
    
    private MatchDTO convertToDTO(Match match) {
        MatchDTO dto = new MatchDTO();
        dto.setId(match.getId());
        dto.setHomeTeam(match.getHomeTeam());
        dto.setAwayTeam(match.getAwayTeam());
        dto.setMatchDate(match.getMatchDate());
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
        PlayerStatsDTO dto = new PlayerStatsDTO();
        dto.setId(player.getId());
        dto.setName(player.getName());
        dto.setPosition(player.getPosition());
        dto.setTeam(player.getTeam());
        dto.setJerseyNumber(player.getJerseyNumber());
        dto.setRating(player.getRating());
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
        dto.setPlayerId(event.getPlayer().getId());
        dto.setPlayerName(event.getPlayer().getName());
        return dto;
    }
}
