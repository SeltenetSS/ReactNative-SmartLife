

import { Stack, useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TaskItem from '../../../../components/task/TaskItem';
import { deleteTask, getTasks, initDatabase, toggleComplete, updateTask } from '../../../../db/tasks';

type Task = {
  id: number;
  title: string;
  completed: number;
};

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const router = useRouter();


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
  <View style={styles.container}>
      <Stack.Screen options={{ title: 'Tapşırıqlar' }} />
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Tapşırıqlar</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/(main)/screens/task/AddTaskScreen')}
        >
          <Text style={styles.addButtonText}>+</Text>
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
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Tapşırıq yoxdur</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F0F4FF' },
  headerContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  header: { fontSize: 28, fontWeight: '700', color: '#1E293B' },
  addButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontSize: 28, fontWeight: '700' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#94A3B8', fontSize: 18 },
});
