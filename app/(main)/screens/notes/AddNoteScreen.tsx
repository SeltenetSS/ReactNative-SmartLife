
// import { Ionicons } from '@expo/vector-icons';
// import { Stack, useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { addNote, Note } from '../../../../db/notes';
// import { addNotificationToHistory } from '../../utils/notifications';
// import { useSettings } from "../../../../contexts/SettingsContext";
// import { strings } from "../../../../constants/strings";

// export default function AddNoteScreen() {
//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');
//   const [reminder, setReminder] = useState('');
//   const router = useRouter();
//     const { language } = useSettings();

//   const generateId = () => Math.random().toString(36).substring(2, 10);

//   const handleBack = () => router.back();

//   const handleAdd = async () => {
//     if (!title.trim()) return Alert.alert('Xəta', 'Başlıq boş ola bilməz');

//     const newNote: Note = {
//       id: generateId(),
//       title: title.trim(),
//       content: content.trim(),
//       reminder: reminder.trim() || undefined,
//     };

//     try {
//       await addNote(newNote);

     
//       if (reminder) {
//         const [hours, minutes] = reminder.split(':').map(Number);
//         const now = new Date();
//         const reminderTime = new Date(
//           now.getFullYear(),
//           now.getMonth(),
//           now.getDate(),
//           hours,
//           minutes,
//           0
//         );

//         if (reminderTime < now) reminderTime.setDate(reminderTime.getDate() + 1);

//         const delay = reminderTime.getTime() - Date.now();
//         console.log(`Bildiriş ${delay / 1000} saniyədən sonra göstəriləcək`);

//         setTimeout(() => {
//           Alert.alert(title, content);
//           setTimeout(() => {
//             addNotificationToHistory({
//               id: generateId(),
//               title,
//               body: content,
//               time: new Date().toISOString(),
//             });
//           }, 5000);
//         }, delay);
//       }

//       Alert.alert('Uğurlu', 'Qeyd əlavə edildi', [
//         { text: 'OK', onPress: () => { Keyboard.dismiss(); router.back(); } }
//       ]);
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Xəta', 'Qeyd əlavə edilərkən xəta baş verdi');
//     }
//   };

//   return (
//    <View style={styles.container}>
//       <Stack.Screen
//         options={{
//           title: strings[language].addNote,
//           headerBackVisible: true,
//           headerLeft: () => (
//             <TouchableOpacity onPress={handleBack} style={{ marginLeft: 10 }}>
//               <Ionicons name="arrow-back" size={24} color="#000" />
//             </TouchableOpacity>
//           ),
//         }}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder={strings[language].title}
//         value={title}
//         onChangeText={setTitle}
//       />

//       <TextInput
//         style={[styles.input, { height: 120 }]}
//         placeholder={strings[language].content}
//         value={content}
//         onChangeText={setContent}
//         multiline
//       />

//       <TextInput
//         style={styles.input}
//         placeholder={strings[language].reminder}
//         value={reminder}
//         onChangeText={setReminder}
//       />

//       <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
//         <Text style={styles.addButtonText}>{strings[language].add}</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#F0F4FF' },
//   input: {
//     borderWidth: 1,
//     borderColor: '#3B82F6',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 15,
//     backgroundColor: '#fff',
//   },
//   addButton: {
//     backgroundColor: '#3B82F6',
//     padding: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   addButtonText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 18,
//   },
// });


import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { addNote, Note } from '../../../../db/notes';
import { addNotificationToHistory } from '../../utils/notifications';
import { useSettings } from "../../../../contexts/SettingsContext";
import { strings } from "../../../../constants/strings";

export default function AddNoteScreen() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reminder, setReminder] = useState('');
  const router = useRouter();
  const { language, isDarkTheme } = useSettings();
  const t = strings[language];

  const COLORS = {
    background: isDarkTheme ? '#1E293B' : '#F0F4FF',
    inputBackground: isDarkTheme ? '#334155' : '#fff',
    text: isDarkTheme ? '#fff' : '#1E293B',
    placeholder: isDarkTheme ? '#94A3B8' : '#6B7280',
    button: '#3B82F6',
    buttonText: '#fff',
    border: '#3B82F6',
  };

  const generateId = () => Math.random().toString(36).substring(2, 10);

  const handleBack = () => router.back();

  const handleAdd = async () => {
    if (!title.trim()) return Alert.alert(t.error, t.emptyTitle);

    const newNote: Note = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      reminder: reminder.trim() || undefined,
    };

    try {
      await addNote(newNote);

      if (reminder) {
        const [hours, minutes] = reminder.split(':').map(Number);
        const now = new Date();
        const reminderTime = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          hours,
          minutes,
          0
        );

        if (reminderTime < now) reminderTime.setDate(reminderTime.getDate() + 1);

        const delay = reminderTime.getTime() - Date.now();
        console.log(`Bildiriş ${delay / 1000} saniyədən sonra göstəriləcək`);

        setTimeout(() => {
          Alert.alert(title, content);
          setTimeout(() => {
            addNotificationToHistory({
              id: generateId(),
              title,
              body: content,
              time: new Date().toISOString(),
            });
          }, 5000);
        }, delay);
      }

      Alert.alert(t.successAdd, t.addNote, [
        { text: 'OK', onPress: () => { Keyboard.dismiss(); router.back(); } }
      ]);
    } catch (err) {
      console.error(err);
      
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Stack.Screen
        options={{
          title: t.addNote,
          headerBackVisible: true,
          headerLeft: () => (
            <TouchableOpacity onPress={handleBack} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.text} />
            </TouchableOpacity>
          ),
        }}
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border }]}
        placeholder={t.title}
        placeholderTextColor={COLORS.placeholder}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border, height: 120 }]}
        placeholder={t.content}
        placeholderTextColor={COLORS.placeholder}
        value={content}
        onChangeText={setContent}
        multiline
      />

      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBackground, color: COLORS.text, borderColor: COLORS.border }]}
        placeholder={t.reminder}
        placeholderTextColor={COLORS.placeholder}
        value={reminder}
        onChangeText={setReminder}
      />

      <TouchableOpacity style={[styles.addButton, { backgroundColor: COLORS.button }]} onPress={handleAdd}>
        <Text style={[styles.addButtonText, { color: COLORS.buttonText }]}>{t.add}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },
  addButton: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    fontWeight: '700',
    fontSize: 18,
  },
});
