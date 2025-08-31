package com.matchanalytics.repository;

import com.matchanalytics.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    @Query("SELECT COUNT(e) FROM Event e WHERE e.player.id = :playerId AND e.eventType = 'GOAL'")
    Long countGoalsByPlayerId(@Param("playerId") Long playerId);
    
    @Query("SELECT COUNT(e) FROM Event e WHERE e.player.id = :playerId AND e.eventType = 'ASSIST'")
    Long countAssistsByPlayerId(@Param("playerId") Long playerId);
}
