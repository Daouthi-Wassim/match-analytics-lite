package com.matchanalytics.service;

import com.matchanalytics.entity.Match;
import com.matchanalytics.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MatchService {
    
    @Autowired
    private MatchRepository matchRepository;
    
    public Match getMatch() {
        return matchRepository.findFirstMatchWithPlayersAndEvents();
    }
}
