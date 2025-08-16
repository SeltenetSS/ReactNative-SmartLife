
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet, Keyboard } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { addNote, Note } from '../../../../db/notes';
import { Ionicons } from '@expo/vector-icons';
import { addNotificationToHistory } from '../utils/notifications';

export default function AddNoteScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reminder, setReminder] = useState('');
  const router = useRouter();

  const generateId = () => Math.random().toString(36).substring(2, 10);

  const handleBack = () => router.back();

  const handleAdd = async () => {
    if (!title.trim()) return Alert.alert('Xəta', 'Başlıq boş ola bilməz');

    const newNote: Note = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      reminder: reminder.trim() || undefined,
    };

    try {
      await addNote(newNote);

      // Xatırlatma vaxtı varsa
      if (reminder) {
        const [hours, minutes] = reminder.split(':').map(Number);
        const now = new Date();
        const reminderTime = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          hours,
          minutes,
          0
        );

        if (reminderTime < now) reminderTime.setDate(reminderTime.getDate() + 1);

        const delay = reminderTime.getTime() - Date.now();
        console.log(`Bildiriş ${delay / 1000} saniyədən sonra göstəriləcək`);

        setTimeout(() => {
          Alert.alert(title, content);
          setTimeout(() => {
            addNotificationToHistory({
              id: generateId(),
              title,
              body: content,
              time: new Date().toISOString(),
            });
          }, 5000);
        }, delay);
      }

      Alert.alert('Uğurlu', 'Qeyd əlavə edildi', [
        { text: 'OK', onPress: () => { Keyboard.dismiss(); router.back(); } }
      ]);
    } catch (err) {
      console.error(err);
      Alert.alert('Xəta', 'Qeyd əlavə edilərkən xəta baş verdi');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Qeyd əlavə et',
          headerBackVisible: true,
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />

      <TextInput
        style={styles.input}
        placeholder="Başlıq"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Məzmun"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Xatırlatma vaxtı (HH:MM)"
        value={reminder}
        onChangeText={setReminder}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>Əlavə et</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F0F4FF' },
  input: {
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#3B82F6',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
});
