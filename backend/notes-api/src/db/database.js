const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../notes.db.json');

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = { nextId: 1, notes: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

console.log('JSON database ready at:', DB_PATH);

module.exports = { readDB, writeDB };
