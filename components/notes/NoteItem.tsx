import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Note } from '../../db/notes';

type Props = {
  note: Note;
  onPress: () => void;
  onDelete: () => void;
};

export default function NoteItem({ note, onPress, onDelete }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{note.title}</Text>
        {note.reminder && <Text style={styles.reminder}>Xatırlatma: {note.reminder}</Text>}
      </View>
      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>Sil</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '600', color: '#1E293B' },
  reminder: { fontSize: 12, color: '#F59E0B', marginTop: 4 },
  delete: { color: '#E63946', fontWeight: '700', fontSize: 14, marginLeft: 10 },
});



// // components/notes/NoteItem.tsx
// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { Note } from '../../db/notes';

// type NoteItemProps = {
//   note: Note;
//   onPress: () => void;
//   onDelete: () => void;
// };

// export default function NoteItem({ note, onPress, onDelete }: NoteItemProps) {
//   return (
//     <View style={styles.container}>
//       <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
//         <Text style={styles.title}>{note.title}</Text>
//         {note.reminder ? <Text style={styles.reminder}>Xatırlatma: {note.reminder}</Text> : null}
//         <Text style={styles.content}>{note.content}</Text>
//       </TouchableOpacity>
//       <TouchableOpacity onPress={onDelete}>
//         <Text style={styles.delete}>Sil</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 14, backgroundColor: '#fff', borderRadius: 12, marginBottom: 12 },
//   title: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
//   reminder: { fontSize: 14, color: '#F59E0B', marginVertical: 4 },
//   content: { fontSize: 16, color: '#334155' },
//   delete: { color: '#E63946', fontWeight: '700', marginTop: 6 },
// });
