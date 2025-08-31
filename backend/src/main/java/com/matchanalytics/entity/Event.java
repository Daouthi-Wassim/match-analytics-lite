package com.matchanalytics.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "event")
public class Event {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "event_type")
    private String eventType;
    
    private Integer timestamp;
    
    @Column(name = "x_coordinate")
    private BigDecimal xCoordinate;
    
    @Column(name = "y_coordinate")
    private BigDecimal yCoordinate;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @ManyToOne
    @JoinColumn(name = "match_id")
    private Match match;
    
    @ManyToOne
    @JoinColumn(name = "player_id")
    private Player player;
    
    public Event() {
        this.createdAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    
    public Integer getTimestamp() { return timestamp; }
    public void setTimestamp(Integer timestamp) { this.timestamp = timestamp; }
    
    public BigDecimal getXCoordinate() { return xCoordinate; }
    public void setXCoordinate(BigDecimal xCoordinate) { this.xCoordinate = xCoordinate; }
    
    public BigDecimal getYCoordinate() { return yCoordinate; }
    public void setYCoordinate(BigDecimal yCoordinate) { this.yCoordinate = yCoordinate; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public Match getMatch() { return match; }
    public void setMatch(Match match) { this.match = match; }
    
    public Player getPlayer() { return player; }
    public void setPlayer(Player player) { this.player = player; }
}
