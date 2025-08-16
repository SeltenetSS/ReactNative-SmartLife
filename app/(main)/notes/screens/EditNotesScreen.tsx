import React, { useEffect, useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet, Keyboard } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { getNotes, updateNote, Note } from '../../../../db/notes';
import { Ionicons } from '@expo/vector-icons';

export default function EditNoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reminder, setReminder] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadNote = async () => {
      const notes = await getNotes();
      const note = notes.find(n => n.id === id);
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setReminder(note.reminder || '');
      }
    };
    loadNote();
  }, [id]);

  const handleUpdate = async () => {
    if (!title.trim()) {
      Alert.alert('Xəta', 'Başlıq boş ola bilməz');
      return;
    }

    try {
      await updateNote(id, {
        title: title.trim(),
        content: content.trim(),
        reminder: reminder.trim() || undefined,
      });
      Alert.alert('Uğurlu', 'Qeyd yeniləndi', [
        { text: 'OK', onPress: () => { Keyboard.dismiss(); router.back(); } }
      ]);
    } catch (err) {
      console.error(err);
      Alert.alert('Xəta', 'Qeyd yenilənərkən xəta baş verdi');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Qeydi düzəlt',
          headerBackVisible: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />
      <TextInput style={styles.input} placeholder="Başlıq" value={title} onChangeText={setTitle} />
      <TextInput style={[styles.input, { height: 120 }]} placeholder="Məzmun" value={content} onChangeText={setContent} multiline />
      <TextInput style={styles.input} placeholder="Xatırlatma vaxtı (HH:MM)" value={reminder} onChangeText={setReminder} />
      <TouchableOpacity style={styles.addButton} onPress={handleUpdate}>
        <Text style={styles.addButtonText}>Yenilə</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F0F4FF' },
  input: { borderWidth: 1, borderColor: '#3B82F6', borderRadius: 12, padding: 12, marginBottom: 15, backgroundColor: '#fff' },
  addButton: { backgroundColor: '#3B82F6', padding: 14, borderRadius: 12, alignItems: 'center' },
  addButtonText: { color: '#fff', fontWeight: '700', fontSize: 18 },
});
