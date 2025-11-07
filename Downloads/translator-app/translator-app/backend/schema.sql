-- Create database and table
CREATE DATABASE IF NOT EXISTS translator_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE translator_db;

CREATE TABLE IF NOT EXISTS words (
  id INT AUTO_INCREMENT PRIMARY KEY,
  spanish VARCHAR(255) NOT NULL,
  english VARCHAR(255) NOT NULL,
  UNIQUE KEY uniq_pair (spanish, english),
  INDEX idx_spanish (spanish),
  INDEX idx_english (english)
);

INSERT INTO words (spanish, english) VALUES
('hola','hello'),
('adiós','goodbye'),
('gracias','thank you'),
('por favor','please'),
('perro','dog'),
('gato','cat')
ON DUPLICATE KEY UPDATE english=VALUES(english);
