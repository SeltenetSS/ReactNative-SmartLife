import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';

type TaskItemProps = {
  id: number;
  title: string;
  completed: boolean;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  onEditSave: (id: number, newTitle: string) => void;
};

export default function TaskItem({ id, title, completed, onToggle, onDelete, onEditSave }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);

  const saveEdit = () => {
    if (editTitle.trim().length === 0) {
      alert('Tapşırıq boş ola bilməz');
      return;
    }
    onEditSave(id, editTitle.trim());
    setIsEditing(false);
  };

  return (
    <View style={styles.taskContainer}>
      <TouchableOpacity
        style={[styles.checkbox, completed && styles.checked]}
        onPress={() => onToggle(id, !completed)}
      >
        {completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={styles.inputEdit}
          value={editTitle}
          onChangeText={setEditTitle}
          autoFocus
          onSubmitEditing={saveEdit}
          returnKeyType="done"
        />
      ) : (
        <Text style={[styles.taskText, completed && styles.taskCompleted]}>
          {title}
        </Text>
      )}

      {isEditing ? (
        <>
          <TouchableOpacity onPress={saveEdit}>
            <Text style={styles.saveText}>Yadda saxla</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsEditing(false)} style={{ marginLeft: 10 }}>
            <Text style={styles.cancelText}>Ləğv et</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Text style={styles.editText}>Redaktə et</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(id)} style={{ marginLeft: 10 }}>
            <Text style={styles.deleteText}>Sil</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#3B82F6',
    borderRadius: 6,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: '#3B82F6',
  },
  checkmark: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  taskText: {
    flex: 1,
    fontSize: 17,
    color: '#1E293B',
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  inputEdit: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  editText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 16,
  },
  saveText: {
    color: '#22C55E',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelText: {
    color: '#EAB308',
    fontWeight: '600',
    fontSize: 16,
  },
  deleteText: {
    color: '#E63946',
    fontWeight: '600',
    fontSize: 16,
  },
});
