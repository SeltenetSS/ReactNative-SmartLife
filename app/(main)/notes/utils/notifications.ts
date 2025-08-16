// import * as Notifications from 'expo-notifications';
// import * as Device from 'expo-device';

// // Bildiriş icazəsini soruş
// export const requestNotificationPermission = async (): Promise<boolean> => {
//   if (!Device.isDevice) {
//     alert('Bildirişlər yalnız real cihazda işləyir.');
//     return false;
//   }

//   const { status: existingStatus } = await Notifications.getPermissionsAsync();
//   let finalStatus = existingStatus;

//   if (existingStatus !== 'granted') {
//     const { status } = await Notifications.requestPermissionsAsync();
//     finalStatus = status;
//   }

//   return finalStatus === 'granted';
// };

// // Bildiriş planlama funksiyası
// export const scheduleNotification = async (
//   title: string,
//   body: string,
//   date: Date
// ) => {
//   await Notifications.scheduleNotificationAsync({
//     content: { title, body },
//     trigger: {
//       type: 'timeInterval', // ✅ type əlavə olundu
//       seconds: Math.max((date.getTime() - Date.now()) / 1000, 1), // keçmiş vaxt olarsa 1 saniyə
//       repeats: false,
//     } as Notifications.TimeIntervalTriggerInput,
//   });
// };

import AsyncStorage from '@react-native-async-storage/async-storage';

export type StoredNotification = {
  id: string;
  title: string;
  body: string;
  time: string; // ISO formatda
};

const STORAGE_KEY = 'past_notifications';

// Bildirişi tarixçəyə əlavə et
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

// Bütün keçmiş bildirişləri çək
export const getPastNotifications = async (): Promise<StoredNotification[]> => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : [];
  } catch (err) {
    console.error('Bildirişlər oxuna bilmədi', err);
    return [];
  }
};

// Tarixçəni sil
export const clearPastNotifications = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};
