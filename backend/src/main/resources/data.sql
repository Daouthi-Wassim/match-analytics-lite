-- Insert sample matches
INSERT INTO matches (match_date, competition, home_team, away_team, home_score, away_score, status, venue) 
VALUES ('2025-08-30', 'Premier League', 'Manchester United', 'Liverpool', 2, 1, 'FINISHED', 'Old Trafford');

INSERT INTO matches (match_date, competition, home_team, away_team, home_score, away_score, status, venue)
VALUES ('2025-08-29', 'Premier League', 'Arsenal', 'Chelsea', 1, 1, 'FINISHED', 'Emirates Stadium');

-- Insert sample players
INSERT INTO players (name, team, position, jersey_number, goals, assists, passes, shots, tackles, rating)
VALUES ('Marcus Rashford', 'Manchester United', 'Forward', 10, 1, 0, 25, 3, 1, 8.5);

INSERT INTO players (name, team, position, jersey_number, goals, assists, passes, shots, tackles, rating)
VALUES ('Mohamed Salah', 'Liverpool', 'Forward', 11, 1, 0, 30, 4, 0, 7.5);

INSERT INTO players (name, team, position, jersey_number, goals, assists, passes, shots, tackles, rating)
VALUES ('Bukayo Saka', 'Arsenal', 'Forward', 7, 1, 0, 40, 2, 2, 8.0);

INSERT INTO players (name, team, position, jersey_number, goals, assists, passes, shots, tackles, rating)
VALUES ('Kai Havertz', 'Chelsea', 'Midfielder', 29, 1, 0, 45, 2, 3, 7.0);

-- Insert sample events
INSERT INTO events (match_id, player_id, event_type, event_minute, event_timestamp, description, position_x, position_y)
VALUES (1, 1, 'GOAL', 23, '2025-08-30 20:23:00', 'Goal from penalty spot', 0.92, 0.5);

INSERT INTO events (match_id, player_id, event_type, event_minute, event_timestamp, description, position_x, position_y)
VALUES (1, 2, 'GOAL', 67, '2025-08-30 21:07:00', 'Header from corner', 0.95, 0.3);

INSERT INTO events (match_id, player_id, event_type, event_minute, event_timestamp, description, position_x, position_y)
VALUES (2, 3, 'GOAL', 45, '2025-08-29 20:45:00', 'Long range shot', 0.75, 0.5);

INSERT INTO events (match_id, player_id, event_type, event_minute, event_timestamp, description, position_x, position_y)
VALUES (2, 4, 'GOAL', 78, '2025-08-29 21:18:00', 'Tap in from close range', 0.98, 0.4);
