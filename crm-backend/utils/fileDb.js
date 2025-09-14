// utils/fileDb.js
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to your JSON "database"
const filePath = path.resolve(__dirname, '../data/users.json');

export async function getUsers() {
  const data = await readFile(filePath, 'utf-8');
  return JSON.parse(data);
}

export async function saveUsers(users) {
  await writeFile(filePath, JSON.stringify(users, null, 2));
}
