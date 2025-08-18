import { Ionicons } from '@expo/vector-icons';
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import NoteItem from '../../../../components/notes/NoteItem';
import { deleteNote, getNotes, Note } from '../../../../db/notes';
import { useSettings } from "../../../../contexts/SettingsContext";
import { strings } from "../../../../constants/strings";

export default function NotesListScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();
  const t = strings[language];

  const COLORS = {
    background: isDarkTheme ? "#1E293B" : "#F0F4FF",
    text: isDarkTheme ? "#fff" : "#1E293B",
    emptyText: isDarkTheme ? "#94A3B8" : "#94A3B8",
    buttonText: "#fff",
    notificationIcon: "#fff",
  };

  const loadNotes = async () => {
    const all = await getNotes();
    setNotes(all.reverse());
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const handleDelete = async (id: string) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen 
        options={{ 
          title: t.notes, 
          headerBackVisible: false, 
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <View style={styles.headerContainer}>
        <Text style={[styles.header, { color: COLORS.text }]}>{t.notes}</Text>
        
        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/(main)/screens/notes/AddNoteScreen')}
          >
            <Text style={[styles.addButtonText, { color: COLORS.buttonText }]}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push('/(main)/screens/notes/NotificationScreen')}
          >
            <Ionicons name="notifications-outline" size={24} color={COLORS.notificationIcon} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onPress={() => router.push({ pathname: '/(main)/screens/notes/NoteDetailModal', params: { id: item.id } })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={[styles.emptyText, { color: COLORS.emptyText }]}>{t.noNotes}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  header: { fontSize: 28, fontWeight: '700' },
  
  buttonsRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  addButton: { 
    backgroundColor: '#3B82F6', 
    borderRadius: 24, 
    width: 40, 
    height: 40, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  addButtonText: { fontSize: 28, fontWeight: '700' },

  notificationButton: {
    backgroundColor: '#F59E0B',
    borderRadius: 24,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 18 },
});
