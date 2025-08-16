import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getPastNotifications, StoredNotification } from '../utils/notifications';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<StoredNotification[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await getPastNotifications();
      setNotifications(data.reverse());
    };
    loadData();
  }, []);

  const renderItem = ({ item }: { item: StoredNotification }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.body}</Text>
      <Text style={styles.time}>{new Date(item.time).toLocaleString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {notifications.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>Bildiriş yoxdur</Text>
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
  container: { flex: 1, padding: 20, backgroundColor: '#F9FAFB' },
  item: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  body: { marginTop: 4, fontSize: 14, color: '#555' },
  time: { marginTop: 4, fontSize: 12, color: '#888' },
});
