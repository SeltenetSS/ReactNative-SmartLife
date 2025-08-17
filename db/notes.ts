import AsyncStorage from '@react-native-async-storage/async-storage';

export type Note = {
  id: string;
  title: string;
  content: string;
  reminder?: string; 
};

const NOTES_KEY = '@notes';


export const getNotes = async (): Promise<Note[]> => {
  const json = await AsyncStorage.getItem(NOTES_KEY);
  return json ? JSON.parse(json) : [];
};


export const saveNotes = async (notes: Note[]): Promise<void> => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};


export const addNote = async (note: Note): Promise<void> => {
  const notes = await getNotes();
  notes.push(note);
  await saveNotes(notes);
};


export const deleteNote = async (id: string): Promise<void> => {
  const notes = await getNotes();
  const filtered = notes.filter(n => n.id !== id);
  await saveNotes(filtered);
};


export const updateNote = async (id: string, updated: Partial<Note>): Promise<void> => {
  const notes = await getNotes();
  const newNotes = notes.map(n => n.id === id ? {...n, ...updated} : n);
  await saveNotes(newNotes);
};


