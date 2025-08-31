package com.matchanalytics.entity;

import jakarta.persistence.*;
import java.util.List;
import java.util.ArrayList;

@Entity
@Table(name = "players")
public class Player {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String position;
    
    @Column(nullable = false)
    private String team;
    
    private Integer jerseyNumber;
    private Double rating = 0.0;
    private Double formRating = 0.0;
    private Integer goals = 0;
    private Integer assists = 0;
    private Integer passes = 0;
    private Integer tackles = 0;
    private Integer shots = 0;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "match_id")
    private Match match;
    


    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public Integer getJerseyNumber() {
        return jerseyNumber;
    }

    public void setJerseyNumber(Integer jerseyNumber) {
        this.jerseyNumber = jerseyNumber;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Double getFormRating() {
        return formRating;
    }

    public void setFormRating(Double formRating) {
        this.formRating = formRating;
    }

    public Integer getGoals() {
        return goals;
    }

    public void setGoals(Integer goals) {
        this.goals = goals;
    }

    public Integer getAssists() {
        return assists;
    }

    public void setAssists(Integer assists) {
        this.assists = assists;
    }

    public Integer getPasses() {
        return passes;
    }

    public void setPasses(Integer passes) {
        this.passes = passes;
    }

    public Integer getTackles() {
        return tackles;
    }

    public void setTackles(Integer tackles) {
        this.tackles = tackles;
    }

    public Integer getShots() {
        return shots;
    }

    public void setShots(Integer shots) {
        this.shots = shots;
    }

    public Match getMatch() {
        return match;
    }

    public void setMatch(Match match) {
        this.match = match;
    }



    /**
     * Calculate form rating based on player performance
     * Formula: Base rating + (goals * 1.5) + (assists * 1.0) + (tackles * 0.5) - (shots missed * 0.2)
     * Normalized to a scale of 0-10
     */
    public void calculateFormRating() {
        double baseRating = this.rating != null ? this.rating : 5.0;
        double goalBonus = (this.goals != null ? this.goals : 0) * 1.5;
        double assistBonus = (this.assists != null ? this.assists : 0) * 1.0;
        double tackleBonus = (this.tackles != null ? this.tackles : 0) * 0.5;
        
        // Assume 30% shot accuracy for missed shots penalty
        int totalShots = this.shots != null ? this.shots : 0;
        int missedShots = (int) (totalShots * 0.7); // 70% missed
        double shotPenalty = missedShots * 0.2;
        
        double calculatedRating = baseRating + goalBonus + assistBonus + tackleBonus - shotPenalty;
        
        // Normalize to 0-10 scale
        this.formRating = Math.max(0.0, Math.min(10.0, calculatedRating));
    }
}
