import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { getPastNotifications, StoredNotification } from '../../utils/notifications';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../../../../contexts/SettingsContext';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);
  const router = useRouter();
  const { isDarkTheme } = useSettings();

  const dynamicColors = {
    background: isDarkTheme ? '#121212' : '#F9FAFB',
    itemBackground: isDarkTheme ? '#1E293B' : '#fff',
    text: isDarkTheme ? '#fff' : '#000',
    secondaryText: isDarkTheme ? '#94A3B8' : '#555',
    border: isDarkTheme ? '#333' : '#ddd',
    icon: isDarkTheme ? '#fff' : '#000',
  };

  useEffect(() => {
    const loadData = async () => {
      const data = await getPastNotifications();
      setNotifications(data.reverse());
    };
    loadData();
  }, []);

  const renderItem = ({ item }: { item: StoredNotification }) => (
    <View style={[styles.item, { backgroundColor: dynamicColors.itemBackground, borderColor: dynamicColors.border }]}>
      <Text style={[styles.title, { color: dynamicColors.text }]}>{item.title}</Text>
      <Text style={[styles.body, { color: dynamicColors.secondaryText }]}>{item.body}</Text>
      <Text style={[styles.time, { color: dynamicColors.secondaryText }]}>{new Date(item.time).toLocaleString()}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: dynamicColors.background }]}>
    
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color={dynamicColors.icon} />
      </TouchableOpacity>

      {notifications.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20, color: dynamicColors.text }}>Bildiriş yoxdur</Text>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  backButton: { marginBottom: 10 },
  item: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  body: { marginTop: 4, fontSize: 14 },
  time: { marginTop: 4, fontSize: 12 },
});
