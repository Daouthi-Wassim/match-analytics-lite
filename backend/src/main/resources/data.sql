-- Insert match data
INSERT INTO matches (id, home_team, away_team, home_score, away_score, date, venue, status, competition) VALUES 
(1, 'Blue FC', 'Red United', 3, 1, '2024-01-15 15:00:00', 'Stadium Arena', 'COMPLETED', 'Premier League');

-- Insert players for Blue FC (home team)
INSERT INTO players (id, name, position, team, goals, assists, tackles, jersey_number, rating, form_rating) VALUES 
(1, 'John Smith', 'Forward', 'Blue FC', 2, 1, 3, 9, 8.5, 8.3),
(2, 'Mike Johnson', 'Midfielder', 'Blue FC', 1, 2, 5, 8, 8.2, 8.5),
(3, 'David Wilson', 'Defender', 'Blue FC', 0, 0, 8, 4, 7.5, 7.0),
(4, 'Chris Brown', 'Goalkeeper', 'Blue FC', 0, 0, 2, 1, 7.8, 7.5),
(5, 'Alex Davis', 'Midfielder', 'Blue FC', 0, 1, 4, 10, 7.0, 6.6),
(6, 'Tom Miller', 'Forward', 'Blue FC', 1, 0, 2, 11, 7.5, 7.3);

-- Insert players for Red United (away team)
INSERT INTO players (id, name, position, team, goals, assists, tackles, jersey_number, rating, form_rating) VALUES 
(7, 'Robert Garcia', 'Forward', 'Red United', 1, 0, 2, 9, 7.2, 6.9),
(8, 'James Martinez', 'Midfielder', 'Red United', 0, 1, 6, 8, 7.5, 7.3),
(9, 'William Rodriguez', 'Defender', 'Red United', 0, 0, 7, 4, 7.2, 7.0),
(10, 'Michael Lopez', 'Goalkeeper', 'Red United', 0, 0, 1, 1, 6.8, 6.5),
(11, 'Daniel Hernandez', 'Midfielder', 'Red United', 0, 0, 3, 10, 6.5, 6.3),
(12, 'Kevin Lee', 'Defender', 'Red United', 0, 0, 5, 2, 7.0, 6.8);

-- Insert events (15 events total)
INSERT INTO events (id, match_id, player_id, event_type, event_minute, event_timestamp, meta) VALUES 
(1, 1, 1, 'GOAL', 12, '2024-01-15 15:12:00', '{"assist_player_id": 2, "position": {"x": 85, "y": 45}}'),
(2, 1, 8, 'PASS', 15, '2024-01-15 15:15:00', '{"to_player_id": 7, "position": {"x": 60, "y": 30}}'),
(3, 1, 3, 'TACKLE', 18, '2024-01-15 15:18:00', '{"successful": true, "position": {"x": 25, "y": 55}}'),
(4, 1, 7, 'SHOT', 22, '2024-01-15 15:22:00', '{"on_target": false, "position": {"x": 80, "y": 40}}'),
(5, 1, 2, 'GOAL', 28, '2024-01-15 15:28:00', '{"assist_player_id": 5, "position": {"x": 88, "y": 50}}'),
(6, 1, 9, 'TACKLE', 35, '2024-01-15 15:35:00', '{"successful": true, "position": {"x": 35, "y": 25}}'),
(7, 1, 6, 'SHOT', 41, '2024-01-15 15:41:00', '{"on_target": false, "position": {"x": 82, "y": 35}}'),
(8, 1, 11, 'PASS', 45, '2024-01-15 15:45:00', '{"to_player_id": 8, "position": {"x": 45, "y": 60}}'),
(9, 1, 7, 'GOAL', 52, '2024-01-15 15:52:00', '{"assist_player_id": 8, "position": {"x": 90, "y": 48}}'),
(10, 1, 3, 'TACKLE', 58, '2024-01-15 15:58:00', '{"successful": true, "position": {"x": 20, "y": 40}}'),
(11, 1, 6, 'GOAL', 65, '2024-01-15 16:05:00', '{"position": {"x": 87, "y": 52}}'),
(12, 1, 12, 'TACKLE', 70, '2024-01-15 16:10:00', '{"successful": true, "position": {"x": 30, "y": 70}}'),
(13, 1, 5, 'PASS', 75, '2024-01-15 16:15:00', '{"to_player_id": 2, "position": {"x": 55, "y": 45}}'),
(14, 1, 9, 'TACKLE', 82, '2024-01-15 16:22:00', '{"successful": true, "position": {"x": 40, "y": 30}}'),
(15, 1, 1, 'SHOT', 88, '2024-01-15 16:28:00', '{"on_target": false, "position": {"x": 85, "y": 42}}');
