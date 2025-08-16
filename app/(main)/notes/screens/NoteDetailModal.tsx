
import { useFocusEffect } from "expo-router"; // expo-router export edir
import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { deleteNote, getNotes, Note } from "../../../../db/notes";
import { Ionicons } from "@expo/vector-icons";

export default function NoteDetailModal() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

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
      "Təsdiq",
      "Bu qeydi silmək istədiyinizə əminsiniz?",
      [
        { text: "İmtina", style: "cancel" },
        {
          text: "Sil",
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
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    ); 
  }

  if (!note) {
    return (
      <View style={styles.center}>
        <Text>Qeyd tapılmadı</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Qeyd Detalları</Text>
        <View style={{ width: 28 }} />
      </View>

      <Text style={styles.title}>{note.title}</Text>
      {note.reminder ? (
        <Text style={styles.reminder}>Xatırlatma: {note.reminder}</Text>
      ) : null}
      <Text style={styles.content}>{note.content}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            router.push({
              pathname: "/(main)/notes/screens/EditNotesScreen",
              params: { id: note.id },
            })
          }
          
        >
          <Text style={styles.btnText}>Düzəlt</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.btnText}>Sil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Bağla</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 6 },
  reminder: { fontSize: 14, color: "#F59E0B", marginBottom: 10 },
  content: { fontSize: 16, color: "#333", marginBottom: 20 },
  buttons: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  editBtn: { backgroundColor: "#25ef9bff", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  deleteBtn: { backgroundColor: "#FF3B30", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  closeBtn: { backgroundColor: "#007AFF", padding: 10, borderRadius: 5, flex: 1, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
});
