import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getNotes, updateNote } from '../../../../db/notes';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';

export default function EditNoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reminder, setReminder] = useState('');
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();
  const t = strings[language];

  const COLORS = {
    background: isDarkTheme ? '#1E293B' : '#F0F4FF',
    inputBackground: isDarkTheme ? '#334155' : '#fff',
    text: isDarkTheme ? '#fff' : '#1E293B',
    placeholder: isDarkTheme ? '#94A3B8' : '#6B7280',
    button: '#3B82F6',
    buttonText: '#fff',
    border: '#3B82F6',
  };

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
      Alert.alert(t.error, t.emptyTitle);
      return;
    }

    try {
      await updateNote(id, {
        title: title.trim(),
        content: content.trim(),
        reminder: reminder.trim() || undefined,
      });
      Alert.alert(t.successUpdate, t.successUpdate, [
        { text: 'OK', onPress: () => { Keyboard.dismiss(); router.back(); } }
      ]);
    } catch (err) {
      console.error(err);
      Alert.alert(t.error, t.error);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen
        options={{
          title: t.editNote,
          headerBackVisible: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border }]}
        placeholder={t.title}
        placeholderTextColor={COLORS.placeholder}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border, height: 120 }]}
        placeholder={t.content}
        placeholderTextColor={COLORS.placeholder}
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border }]}
        placeholder={t.reminder}
        placeholderTextColor={COLORS.placeholder}
        value={reminder}
        onChangeText={setReminder}
      />

      <TouchableOpacity style={[styles.addButton, { backgroundColor: COLORS.button }]} onPress={handleUpdate}>
        <Text style={[styles.addButtonText, { color: COLORS.buttonText }]}>{t.update}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },
  addButton: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: { fontWeight: '700', fontSize: 18 },
});
