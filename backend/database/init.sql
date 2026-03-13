-- ============================================
-- GeoEvent - Script de création de la base de données
-- ============================================

CREATE DATABASE IF NOT EXISTS geoevent
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE geoevent;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS utilisateur (
  id_user INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Table des événements
CREATE TABLE IF NOT EXISTS event (
  id_event INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(255) NOT NULL,
  description TEXT,
  date_event DATE NOT NULL,
  heure_event TIME,
  lat DECIMAL(10, 8) NOT NULL,
  lng DECIMAL(11, 8) NOT NULL,
  categorie VARCHAR(100) NOT NULL,
  id_user INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES utilisateur(id_user) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table des réservations
CREATE TABLE IF NOT EXISTS reservation (
  id_reservation INT AUTO_INCREMENT PRIMARY KEY,
  id_user INT NOT NULL,
  id_event INT NOT NULL,
  nombre_places INT NOT NULL DEFAULT 1,
  statut ENUM('confirmée', 'annulée', 'en attente') DEFAULT 'confirmée',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES utilisateur(id_user) ON DELETE CASCADE,
  FOREIGN KEY (id_event) REFERENCES event(id_event) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Table des avis
CREATE TABLE IF NOT EXISTS review (
  id_review INT AUTO_INCREMENT PRIMARY KEY,
  commentaire TEXT NOT NULL,
  note DECIMAL(2, 1) NOT NULL CHECK (note >= 1 AND note <= 5),
  id_user INT NOT NULL,
  id_event INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES utilisateur(id_user) ON DELETE CASCADE,
  FOREIGN KEY (id_event) REFERENCES event(id_event) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Index pour optimiser les requêtes fréquentes
CREATE INDEX idx_event_user ON event(id_user);
CREATE INDEX idx_event_date ON event(date_event);
CREATE INDEX idx_event_categorie ON event(categorie);
CREATE INDEX idx_reservation_user ON reservation(id_user);
CREATE INDEX idx_reservation_event ON reservation(id_event);
CREATE INDEX idx_review_user ON review(id_user);
CREATE INDEX idx_review_event ON review(id_event);
