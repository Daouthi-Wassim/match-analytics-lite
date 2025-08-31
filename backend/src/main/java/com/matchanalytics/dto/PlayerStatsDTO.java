package com.matchanalytics.dto;

public class PlayerStatsDTO {
    private Long id;
    private String name;
    private String team;
    private String position;
    private Long goals;
    private Long assists;
    private Double rating;
    
    public PlayerStatsDTO(Long id, String name, String team, String position, Long goals, Long assists, Double rating) {
        this.id = id;
        this.name = name;
        this.team = team;
        this.position = position;
        this.goals = goals;
        this.assists = assists;
        this.rating = rating;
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
    
    public Long getGoals() { return goals; }
    public void setGoals(Long goals) { this.goals = goals; }
    
    public Long getAssists() { return assists; }
    public void setAssists(Long assists) { this.assists = assists; }
    
    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
}
