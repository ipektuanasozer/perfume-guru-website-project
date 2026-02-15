const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// always use the same DB file path
const db = new sqlite3.Database(path.join(__dirname, "perfumes.db"));

// ensure table exists (works for server.js AND seedPerfumes.js)
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS perfumes(
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      brand TEXT NOT NULL,
      gender TEXT,
      season TEXT,
      occasion TEXT,
      intensity INTEGER,
      price INTEGER,
      notes TEXT,
      img TEXT
    )
  `);
});

module.exports = db;
