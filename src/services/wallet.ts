import { openDatabaseAsync } from 'expo-sqlite';
import type { Entry } from '../utils/finance';

async function initialize() {
    const db = await openDatabaseAsync('wallet.db');
    await db.execAsync(`CREATE TABLE IF NOT EXISTS entries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        cents INTEGER NOT NULL CHECK (cents <> 0)
    )`);
    return db;
}

let connection: ReturnType<typeof initialize> | undefined;
function database() {
    return connection ??= initialize().catch(error => {
        connection = undefined;
        throw error;
    });
}

export async function loadEntries() {
    const db = await database();
    return db.getAllAsync<Entry>('SELECT * FROM entries ORDER BY date DESC, id DESC');
}

export async function insertEntry(entry: Omit<Entry, 'id'>) {
    const db = await database();
    const result = await db.runAsync(
        'INSERT INTO entries (description, category, date, cents) VALUES (?, ?, ?, ?)',
        entry.description, entry.category, entry.date, entry.cents
    );
    return { ...entry, id: result.lastInsertRowId };
}

export async function deleteEntry(id: number) {
    const db = await database();
    await db.runAsync('DELETE FROM entries WHERE id = ?', id);
}
