package com.matchanalytics.service;

import com.matchanalytics.dto.PlayerStatsDTO;
import com.matchanalytics.entity.Player;
import com.matchanalytics.repository.PlayerRepository;
import com.matchanalytics.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class PlayerService {
    
    @Autowired
    private PlayerRepository playerRepository;
    
    @Autowired
    private EventRepository eventRepository;
    
    public PlayerStatsDTO getPlayerStats(Long playerId) {
        Optional<Player> playerOpt = playerRepository.findById(playerId);
        if (playerOpt.isEmpty()) {
            return null;
        }
        
        Player player = playerOpt.get();
        Long goals = eventRepository.countGoalsByPlayerId(playerId);
        Long assists = eventRepository.countAssistsByPlayerId(playerId);
        Double rating = calculateRating(goals, assists);
        
        return new PlayerStatsDTO(
            player.getId(),
            player.getName(),
            player.getTeam(),
            player.getPosition(),
            goals,
            assists,
            rating
        );
    }
    
    private Double calculateRating(Long goals, Long assists) {
        return 6.0 + (goals * 0.5) + (assists * 0.3);
    }
}
