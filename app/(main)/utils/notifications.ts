

import AsyncStorage from '@react-native-async-storage/async-storage';

export type StoredNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
};

const STORAGE_KEY = 'past_notifications';


export const addNotificationToHistory = async (notif: StoredNotification) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const parsed: StoredNotification[] = existing ? JSON.parse(existing) : [];
    parsed.push(notif);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (err) {
    console.error('Bildiriş tarixçəyə yazıla bilmədi', err);
  }
};


export const getPastNotifications = async (): Promise<StoredNotification[]> => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : [];
  } catch (err) {
    console.error('Bildirişlər oxuna bilmədi', err);
    return [];
  }
};


export const clearPastNotifications = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};
export const deleteNotification = async (id: string) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const parsed: StoredNotification[] = existing ? JSON.parse(existing) : [];
    const filtered = parsed.filter(notif => notif.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.error('Bildiriş silinə bilmədi', err);
  }
};
