
-- =============================================
-- BFF - Bibliothèque Familiale Forever
-- Création de la base de données
-- =============================================

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS BFF
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE BFF;


-- =============================================
-- SUPPRESSION DES TABLES EXISTANTES
-- =============================================

-- Suppression de la table associative en premier
DROP TABLE IF EXISTS Members_has_Books;

DROP TABLE IF EXISTS Books;

DROP TABLE IF EXISTS Members;


-- =============================================
-- TABLE : Members
-- =============================================

CREATE TABLE Members (
    id INT NOT NULL AUTO_INCREMENT,
    firstname VARCHAR(45) NOT NULL,
    lastname VARCHAR(45) NOT NULL,
    email VARCHAR(45) NOT NULL,
    password VARCHAR(255) NOT NULL,

    PRIMARY KEY (id),
    UNIQUE KEY email_UNIQUE (email)

) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;


-- =============================================
-- TABLE : Books
-- =============================================

CREATE TABLE Books (
    id INT NOT NULL AUTO_INCREMENT,
    title VARCHAR(45) NOT NULL,
    genre VARCHAR(45) NOT NULL,
    author VARCHAR(45) DEFAULT NULL,
    editor VARCHAR(45) DEFAULT NULL,
    publication YEAR DEFAULT NULL,

    PRIMARY KEY (id),

    UNIQUE KEY title_genre (title, genre)

) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;


-- =============================================
-- TABLE : Members_has_Books
-- =============================================

CREATE TABLE Members_has_Books (
    member_id INT NOT NULL,
    book_id INT NOT NULL,

    PRIMARY KEY (member_id, book_id),

    -- Un livre ne peut être associé qu'à un seul membre
    UNIQUE KEY uq_book_id (book_id),

    CONSTRAINT fk_Members_has_Books_Members
        FOREIGN KEY (member_id)
        REFERENCES Members (id)
        ON DELETE NO ACTION
        ON UPDATE NO ACTION,

    CONSTRAINT fk_Members_has_Books_Books
        FOREIGN KEY (book_id)
        REFERENCES Books (id)
        ON DELETE NO ACTION
        ON UPDATE NO ACTION

) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;


