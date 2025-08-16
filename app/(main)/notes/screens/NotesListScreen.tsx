import React, { useState, useCallback } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter, Stack } from 'expo-router';
import { getNotes, deleteNote, Note } from '../../../../db/notes';
import NoteItem from '../../../../components/notes/NoteItem';

export default function NotesListScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const router = useRouter();

  const loadNotes = async () => {
    const all = await getNotes();
    setNotes(all.reverse()); // son əlavə olunan ilk görünür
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
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Qeydlər' ,headerBackVisible: true}} />
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Qeydlər</Text>
      <TouchableOpacity
  style={styles.addButton}
  onPress={() => router.push('/(main)/notes/screens/AddNoteScreen')}
>
  <Text style={styles.addButtonText}>+</Text>
</TouchableOpacity>

      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onPress={() => router.push({ pathname: '/(main)/notes/screens/NoteDetailModal', params: { id: item.id } })}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Qeyd yoxdur</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F0F4FF' },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  header: { fontSize: 28, fontWeight: '700', color: '#1E293B' },
  addButton: { backgroundColor: '#3B82F6', borderRadius: 24, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 28, fontWeight: '700' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#94A3B8', fontSize: 18 },
});
