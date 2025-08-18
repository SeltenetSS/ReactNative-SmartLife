import { Stack, useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TaskItem from '../../../../components/task/TaskItem';
import { deleteTask, getTasks, initDatabase, toggleComplete, updateTask } from '../../../../db/tasks';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';
import { Ionicons } from '@expo/vector-icons';

type Task = {
  id: number;
  title: string;
  completed: number;
};

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();

  const COLORS = {
    background: isDarkTheme ? '#121212' : '#F0F4FF',
    headerText: isDarkTheme ? '#fff' : '#1E293B',
    emptyText: isDarkTheme ? '#94A3B8' : '#94A3B8',
  };

  useFocusEffect(
    React.useCallback(() => {
      const prepare = async () => {
        await initDatabase();
        loadTasks();
      };
      prepare();
    }, [])
  );

  const loadTasks = async () => {
    const allTasks = await getTasks();
    setTasks(allTasks);
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  const handleToggle = async (id: number, completed: boolean) => {
    await toggleComplete(id, completed);
    loadTasks();
  };

  const handleEditSave = async (id: number, newTitle: string) => {
    await updateTask(id, newTitle);
    loadTasks();
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen
        options={{
          title: strings[language].tasks,
          headerBackVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.headerText} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.headerContainer}>
        <Text style={[styles.header, { color: COLORS.headerText }]}>{strings[language].tasks}</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/(main)/screens/task/AddTaskScreen')}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            id={item.id}
            title={item.title}
            completed={item.completed === 1}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEditSave={handleEditSave}
            deleteIcon={<Ionicons name="trash-outline" size={24} color="#FF3B30" />}
            editIcon={<Ionicons name="create-outline" size={24} color="#3B82F6" />}
            language={language}
            strings={strings[language]}
          />
        )}
        ListEmptyComponent={<Text style={[styles.emptyText, { color: COLORS.emptyText }]}>{strings[language].noNotes}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  header: { fontSize: 28, fontWeight: '700' },
  addButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 18 },
});
