PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS CLIENTE (
    idCliente INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre    TEXT NOT NULL,
    telefono  TEXT,
    correo    TEXT
);
