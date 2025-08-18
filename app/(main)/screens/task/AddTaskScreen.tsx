import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { insertTask } from '../../../../db/tasks';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';
import { Ionicons } from '@expo/vector-icons';

export default function AddTaskScreen() {
  const [taskTitle, setTaskTitle] = useState('');
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();
  const t = strings[language];

  const COLORS = {
    background: isDarkTheme ? '#121212' : '#F0F4FF',
    text: isDarkTheme ? '#fff' : '#1E293B',
    inputBackground: isDarkTheme ? '#1E293B' : '#fff',
    border: isDarkTheme ? '#333' : '#ccc',
    button: '#3B82F6',
    buttonText: '#fff',
  };

  const addTask = async () => {
    if (taskTitle.trim() === '') {
      Alert.alert(t.error, t.emptyTitle);
      return;
    }
    await insertTask(taskTitle.trim());
    Alert.alert(t.successAdd, `${t.addTask}: ${taskTitle}`);
    Keyboard.dismiss();
    router.back();
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: t.addTask,
          headerBackVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={[styles.container, { backgroundColor: COLORS.background }]}>
        <Text style={[styles.header, { color: COLORS.text }]}>{t.addTask}</Text>

        <TextInput
          style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border }]}
          placeholder={t.title}
          placeholderTextColor={isDarkTheme ? '#94A3B8' : '#6B7280'}
          value={taskTitle}
          onChangeText={setTaskTitle}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />

        <TouchableOpacity style={[styles.addButton, { backgroundColor: COLORS.button }]} onPress={addTask}>
          <Text style={[styles.addButtonText, { color: COLORS.buttonText }]}>+</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 20 },
  addButton: { padding: 14, borderRadius: 8, alignItems: 'center' },
  addButtonText: { fontWeight: '700', fontSize: 24 },
});
