

import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { insertTask } from '../../../../db/tasks';

export default function AddTaskScreen() {
  const [taskTitle, setTaskTitle] = useState('');
  const router = useRouter();

  const addTask = async () => {
    if (taskTitle.trim() === '') {
      Alert.alert('Xəta', 'Tapşırıq boş ola bilməz');
      return;
    }
    await insertTask(taskTitle.trim());
    Alert.alert('Uğurlu', `Tapşırıq əlavə edildi: ${taskTitle}`);
    Keyboard.dismiss();
    router.back();
  };

  return (
    <>
      {/* 📌 Burada səhifə başlığını veririk */}
      <Stack.Screen options={{ title: 'Tapşırıq əlavə et' }} />
      <View style={styles.container}>
        <Text style={styles.header}>Yeni Tapşırıq Əlavə Et</Text>
        <TextInput
          style={styles.input}
          placeholder="Tapşırıq adı"
          value={taskTitle}
          onChangeText={setTaskTitle}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Əlavə et</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 20 },
  addButton: { backgroundColor: 'blue', padding: 14, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: 'white', fontWeight: '700', fontSize: 18 },
});
