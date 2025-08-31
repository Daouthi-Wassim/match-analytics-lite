package com.matchanalytics.repository;

import com.matchanalytics.entity.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    @Query("SELECT m FROM Match m LEFT JOIN FETCH m.players LEFT JOIN FETCH m.events")
    Match findFirstMatchWithPlayersAndEvents();
}
