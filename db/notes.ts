import AsyncStorage from '@react-native-async-storage/async-storage';

export type Note = {
  id: string;
  title: string;
  content: string;
  reminder?: string; // xatırlatma vaxtı (HH:MM)
};

const NOTES_KEY = '@notes';

// Bütün qeydləri gətir
export const getNotes = async (): Promise<Note[]> => {
  const json = await AsyncStorage.getItem(NOTES_KEY);
  return json ? JSON.parse(json) : [];
};

// Qeydləri yadda saxla
export const saveNotes = async (notes: Note[]): Promise<void> => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

// Yeni qeyd əlavə et
export const addNote = async (note: Note): Promise<void> => {
  const notes = await getNotes();
  notes.push(note);
  await saveNotes(notes);
};

// Qeyd sil
export const deleteNote = async (id: string): Promise<void> => {
  const notes = await getNotes();
  const filtered = notes.filter(n => n.id !== id);
  await saveNotes(filtered);
};

// Qeyd yenilə
export const updateNote = async (id: string, updated: Partial<Note>): Promise<void> => {
  const notes = await getNotes();
  const newNotes = notes.map(n => n.id === id ? {...n, ...updated} : n);
  await saveNotes(newNotes);
};



// // db/notes.ts
// import * as SQLite from 'expo-sqlite';

// let db: SQLite.SQLiteDatabase | null = null;

// export const initDatabase = async () => {
//     if (!db) {
//         db = await SQLite.openDatabaseAsync('notes.db');
//         await db.execAsync(`
//             CREATE TABLE IF NOT EXISTS notes (
//                 id INTEGER PRIMARY KEY AUTOINCREMENT,
//                 title TEXT NOT NULL,
//                 content TEXT,
//                 reminder TEXT
//             );
//         `);
//     }
// };

// export type Note = {
//     id: number;
//     title: string;
//     content: string;
//     reminder: string | null;
// };

// export const insertNote = async (note: Note) => {
//     if (!db) await initDatabase();
//     await db!.runAsync(
//         'INSERT INTO notes (title, content, reminder) VALUES (?,?,?)',
//         [note.title, note.content, note.reminder]
//     );
// };

// export const getNotes = async (): Promise<Note[]> => {
//     if (!db) await initDatabase();
//     return await db!.getAllAsync('SELECT * FROM notes');
// };

// export const deleteNote = async (id: number) => {
//     if (!db) await initDatabase();
//     await db!.runAsync('DELETE FROM notes WHERE id = ?', [id]);
// };
