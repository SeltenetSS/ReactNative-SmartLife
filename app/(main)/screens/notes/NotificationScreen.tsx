import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getPastNotifications, deleteNotification, StoredNotification } from '../../utils/notifications';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);
  const router = useRouter();
  const { isDarkTheme, language } = useSettings();
  const t = strings[language];

  const COLORS = {
    background: isDarkTheme ? '#121212' : '#F9FAFB',
    itemBackground: isDarkTheme ? '#1E293B' : '#fff',
    text: isDarkTheme ? '#fff' : '#000',
    secondaryText: isDarkTheme ? '#94A3B8' : '#555',
    border: isDarkTheme ? '#333' : '#ddd',
    icon: isDarkTheme ? '#fff' : '#000',
    deleteBtn: '#FF3B30',
  };

  useEffect(() => {
    const loadData = async () => {
      const data = await getPastNotifications();
      setNotifications(data.reverse());
    };
    loadData();
  }, []);

  const handleDelete = (id: string) => {
    Alert.alert(
      t.confirmDelete,
      '',
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.delete,
          style: 'destructive',
          onPress: async () => {
            await deleteNotification(id);
            setNotifications(notifications.filter(n => n.id !== id));
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: StoredNotification }) => (
    <View style={[styles.item, { backgroundColor: COLORS.itemBackground, borderColor: COLORS.border }]}>
      <View style={styles.itemRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: COLORS.text }]}>{item.title}</Text>
          <Text style={[styles.body, { color: COLORS.secondaryText }]}>{item.body}</Text>
          <Text style={[styles.time, { color: COLORS.secondaryText }]}>{new Date(item.time).toLocaleString()}</Text>
        </View>

        <TouchableOpacity onPress={() => handleDelete(item.id)} style={[styles.deleteButton, { backgroundColor: COLORS.deleteBtn }]}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen
        options={{
          title: t.notifications, 
          headerBackVisible: false, 
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.icon} />
            </TouchableOpacity>
          ),
        }}
      />

      {notifications.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20, color: COLORS.secondaryText }}>{t.noNotifications || 'Bildiriş yoxdur'}</Text>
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
  item: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
  },
  itemRow: { flexDirection: 'row', alignItems: 'center' },
  title: { fontWeight: 'bold', fontSize: 16 },
  body: { marginTop: 4, fontSize: 14 },
  time: { marginTop: 4, fontSize: 12 },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
