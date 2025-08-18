import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { ReactNode } from 'react';
import { useSettings } from '../../contexts/SettingsContext';

type TaskItemProps = {
  id: number;
  title: string;
  completed: boolean;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  onEditSave: (id: number, newTitle: string) => void;
  deleteIcon?: ReactNode;
  editIcon?: ReactNode;
  language: 'az' | 'en';
  strings: { [key: string]: string };
};

export default function TaskItem({
  id,
  title,
  completed,
  onToggle,
  onDelete,
  onEditSave,
  deleteIcon,
  editIcon,
  language,
  strings
}: TaskItemProps) {
  const { isDarkTheme } = useSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);

  // Dark/light theme üçün rənglər
  const COLORS = {
    background: isDarkTheme ? '#1E293B' : '#fff',
    text: isDarkTheme ? '#fff' : '#1E293B',              // əsas yazı rəngi
    completedText: isDarkTheme ? '#CBD5E1' : '#94A3B8', // tamamlanmış task
    border: '#3B82F6',
    edit: '#3B82F6',
    save: '#22C55E',
    cancel: '#EAB308',
    delete: '#E63946',
    checkboxChecked: '#3B82F6',
  };

  const saveEdit = () => {
    if (editTitle.trim().length === 0) {
      alert(strings.emptyTitle);
      return;
    }
    onEditSave(id, editTitle.trim());
    setIsEditing(false);
  };

  return (
    <View style={[styles.taskContainer, { backgroundColor: COLORS.background }]}>
      <TouchableOpacity
        style={[styles.checkbox, completed && { backgroundColor: COLORS.checkboxChecked }]}
        onPress={() => onToggle(id, !completed)}
      >
        {completed && <Text style={[styles.checkmark, { color: COLORS.text }]}>✓</Text>}
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={[
            styles.inputEdit,
            {
              backgroundColor: COLORS.background,
              color: COLORS.text,
              borderColor: COLORS.border
            }
          ]}
          value={editTitle}
          onChangeText={setEditTitle}
          autoFocus
          onSubmitEditing={saveEdit}
          returnKeyType="done"
        />
      ) : (
        <Text
          style={[
            styles.taskText,
            { color: COLORS.text },
            completed && { textDecorationLine: 'line-through', color: COLORS.completedText }
          ]}
        >
          {title}
        </Text>
      )}

      {isEditing ? (
        <>
          <TouchableOpacity onPress={saveEdit} style={{ marginLeft: 10 }}>
            {editIcon || <Text style={[styles.saveText, { color: COLORS.save }]}>{strings.save}</Text>}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsEditing(false)} style={{ marginLeft: 10 }}>
            <Text style={[styles.cancelText, { color: COLORS.cancel }]}>{strings.cancel}</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            {editIcon || <Text style={[styles.editText, { color: COLORS.edit }]}>{strings.edit}</Text>}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(id)} style={{ marginLeft: 10 }}>
            {deleteIcon || <Text style={[styles.deleteText, { color: COLORS.delete }]}>{strings.delete}</Text>}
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
  checkmark: { fontWeight: '700', fontSize: 18 },
  taskText: { flex: 1, fontSize: 17 },
  inputEdit: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  editText: { fontWeight: '600', fontSize: 16 },
  saveText: { fontWeight: '600', fontSize: 16 },
  cancelText: { fontWeight: '600', fontSize: 16 },
  deleteText: { fontWeight: '600', fontSize: 16 },
});
