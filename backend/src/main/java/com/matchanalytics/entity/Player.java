package com.matchanalytics.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "player")
public class Player {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String team;
    private String position;
    
    @Column(name = "jersey_number")
    private Integer jerseyNumber;
    
    @ManyToOne
    @JoinColumn(name = "match_id")
    private Match match;
    
    public Player() {}
    
    public Player(String name, String team, String position, Integer jerseyNumber) {
        this.name = name;
        this.team = team;
        this.position = position;
        this.jerseyNumber = jerseyNumber;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }
    
    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }
    
    public Integer getJerseyNumber() { return jerseyNumber; }
    public void setJerseyNumber(Integer jerseyNumber) { this.jerseyNumber = jerseyNumber; }
    
    public Match getMatch() { return match; }
    public void setMatch(Match match) { this.match = match; }
}
