import { Ionicons } from "@expo/vector-icons";
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { deleteNote, getNotes, Note } from "../../../../db/notes";
import { useSettings } from "../../../../contexts/SettingsContext";
import { strings } from "../../../../constants/strings";

export default function NoteDetailModal() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();
  const t = strings[language];

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  const COLORS = {
    background: isDarkTheme ? "#1E293B" : "#fff",
    text: isDarkTheme ? "#fff" : "#000",
    content: isDarkTheme ? "#E2E8F0" : "#333",
    reminder: "#F59E0B",
    buttonText: "#fff",
  };

  const fetchNote = async () => {
    const allNotes = await getNotes();
    const found = allNotes.find((n) => n.id === id);
    setNote(found || null);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchNote();
    }, [id])
  );

  const handleDelete = async () => {
    Alert.alert(
      t.confirmDelete,
      "",
      [
        { text: t.cancel, style: "cancel" },
        {
          text: t.delete,
          style: "destructive",
          onPress: async () => {
            await deleteNote(id as string);
            router.back();
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: COLORS.background }]}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!note) {
    return (
      <View style={[styles.center, { backgroundColor: COLORS.background }]}>
        <Text style={{ color: COLORS.text }}>{t.noteNotFound}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen
        options={{
          title: t.noteDetails,
          headerBackVisible: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <Text style={[styles.title, { color: COLORS.text }]}>{note.title}</Text>
      {note.reminder && (
        <Text style={[styles.reminder, { color: COLORS.reminder }]}>
          {t.reminder}: {note.reminder}
        </Text>
      )}
      <Text style={[styles.content, { color: COLORS.content }]}>{note.content}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            router.push({
              pathname: "/(main)/screens/notes/EditNotesScreen",
              params: { id: note.id },
            })
          }
        >
          <Text style={[styles.btnText, { color: COLORS.buttonText }]}>{t.update}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={[styles.btnText, { color: COLORS.buttonText }]}>{t.delete}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={[styles.btnText, { color: COLORS.buttonText }]}>{t.close}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 6 },
  reminder: { fontSize: 14, marginBottom: 10 },
  content: { fontSize: 16, marginBottom: 20 },
  buttons: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  editBtn: { backgroundColor: "#25ef9bff", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  deleteBtn: { backgroundColor: "#FF3B30", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  closeBtn: { backgroundColor: "#007AFF", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  btnText: { fontWeight: "bold" },
});
