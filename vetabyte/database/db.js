const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

// La base de datos se crea automáticamente dentro de esta carpeta.
const dbPath = path.join(__dirname, 'vetabyte.db');
const db = new Database(dbPath);

// Activa las claves foráneas y un modo de escritura adecuado para SQLite.
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

// Crea las tablas definidas en schema.sql si todavía no existen.
const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');
db.exec(schema);

console.log('Base de datos SQLite conectada:', dbPath);

module.exports = db;
