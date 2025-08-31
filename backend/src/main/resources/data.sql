-- Insert sample match
INSERT INTO match (home_team, away_team, match_date, home_score, away_score, status) 
VALUES ('Barcelona', 'Real Madrid', '2024-12-15 20:00:00', 2, 1, 'COMPLETED');

-- Insert players for Barcelona
INSERT INTO player (name, team, position, jersey_number, match_id) VALUES
('Lionel Messi', 'Barcelona', 'Forward', 10, 1),
('Gerard Piqué', 'Barcelona', 'Defender', 3, 1),
('Sergio Busquets', 'Barcelona', 'Midfielder', 5, 1),
('Jordi Alba', 'Barcelona', 'Defender', 18, 1),
('Antoine Griezmann', 'Barcelona', 'Forward', 7, 1),
('Frenkie de Jong', 'Barcelona', 'Midfielder', 21, 1);

-- Insert players for Real Madrid
INSERT INTO player (name, team, position, jersey_number, match_id) VALUES
('Karim Benzema', 'Real Madrid', 'Forward', 9, 1),
('Sergio Ramos', 'Real Madrid', 'Defender', 4, 1),
('Luka Modrić', 'Real Madrid', 'Midfielder', 10, 1),
('Toni Kroos', 'Real Madrid', 'Midfielder', 8, 1),
('Vinícius Jr.', 'Real Madrid', 'Forward', 20, 1),
('Casemiro', 'Real Madrid', 'Midfielder', 14, 1);

-- Insert events
INSERT INTO event (match_id, player_id, event_type, timestamp, x_coordinate, y_coordinate) VALUES
(1, 1, 'GOAL', 23, 85.5, 45.2),
(1, 5, 'GOAL', 67, 88.1, 52.3),
(1, 1, 'ASSIST', 67, 75.3, 41.8),
(1, 3, 'PASS', 15, 45.2, 50.1),
(1, 6, 'PASS', 28, 62.7, 38.9),
(1, 4, 'TACKLE', 34, 25.8, 45.6),
(1, 2, 'TACKLE', 56, 18.3, 52.1),
(1, 7, 'GOAL', 45, 82.9, 48.7),
(1, 9, 'ASSIST', 45, 78.2, 44.3),
(1, 10, 'PASS', 12, 55.4, 49.2),
(1, 11, 'PASS', 39, 68.1, 35.7),
(1, 8, 'TACKLE', 41, 52.3, 47.8),
(1, 12, 'TACKLE', 73, 42.1, 51.4),
(1, 7, 'SHOT', 78, 89.2, 46.5),
(1, 1, 'SHOT', 82, 87.6, 49.1);
