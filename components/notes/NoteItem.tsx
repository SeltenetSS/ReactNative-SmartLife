import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Note } from '../../db/notes';
import { useSettings } from '../../contexts/SettingsContext';

type Props = {
  note: Note;
  onPress: () => void;
  onDelete: () => void;
};

export default function NoteItem({ note, onPress, onDelete }: Props) {
  const { isDarkTheme } = useSettings();

  const COLORS = {
    background: isDarkTheme ? '#1E293B' : '#fff',
    text: isDarkTheme ? '#fff' : '#1E293B',
    reminder: isDarkTheme ? '#FBBF24' : '#F59E0B',
    delete: '#E63946',
  };

  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: COLORS.background }]} onPress={onPress}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: COLORS.text }]}>{note.title}</Text>
        {note.reminder && <Text style={[styles.reminder, { color: COLORS.reminder }]}>Xatırlatma: {note.reminder}</Text>}
      </View>
      <TouchableOpacity onPress={onDelete}>
        <Text style={[styles.delete, { color: COLORS.delete }]}>Sil</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '600' },
  reminder: { fontSize: 12, marginTop: 4 },
  delete: { fontWeight: '700', fontSize: 14, marginLeft: 10 },
});
