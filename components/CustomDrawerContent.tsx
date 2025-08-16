

// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function CustomDrawerContent() {
//   const [notesOpen, setNotesOpen] = useState(false);
//   const [tasksOpen, setTasksOpen] = useState(false);
//   const router = useRouter();

//   const DrawerItem = ({ label, onPress, icon }: { label: string; onPress: () => void; icon?: string }) => (
//     <TouchableOpacity style={styles.item} onPress={onPress}>
//       {icon && <Ionicons name={icon as any} size={20} style={styles.icon} />}
//       <Text style={styles.label}>{label}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ScrollView>
//         <DrawerItem label="Ana Səhifə" onPress={() => router.push('/home')} icon="home-outline" />

//         {/* Tasks bölməsi */}
//         <TouchableOpacity style={styles.item} onPress={() => setTasksOpen(!tasksOpen)}>
//           <Ionicons name="checkmark-done-outline" size={20} style={styles.icon} />
//           <Text style={styles.label}>Tapşırıqlar</Text>
//         </TouchableOpacity>
//         {tasksOpen && (
//           <View style={styles.subMenu}>
//             <DrawerItem label="Add Task" onPress={() => router.push('/(main)/task/screens/AddTaskScreen')} />
//             <DrawerItem label="Task List" onPress={() => router.push('/(main)/task')} />
//           </View>
//         )}

//         {/* Notes bölməsi */}
//         <TouchableOpacity style={styles.item} onPress={() => setNotesOpen(!notesOpen)}>
//           <Ionicons name="create-outline" size={20} style={styles.icon} />
//           <Text style={styles.label}>Qeydlər</Text>
//         </TouchableOpacity>
//         {notesOpen && (
//           <View style={styles.subMenu}>
//             <DrawerItem label="Add Note" onPress={() => router.push('/(main)/notes/screens/AddNoteScreen')} />
//             <DrawerItem label="Notifications" onPress={() => router.push('/(main)/notes/screens/NotificationScreen')} />
//           </View>
//         )}

//         <DrawerItem label="Hava Proqnozu" onPress={() => router.push('/weather')} icon="cloud-outline" />
//         <DrawerItem label="Xəbərlər" onPress={() => router.push('/news')} icon="newspaper-outline" />
//         <DrawerItem label="Profil" onPress={() => router.push('/profile')} icon="person-outline" />
//         <DrawerItem label="Ayarlar" onPress={() => router.push('/settings')} icon="settings-outline" />
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//   },
//   icon: {
//     marginRight: 10,
//   },
//   label: {
//     fontSize: 16,
//   },
//   subMenu: {
//     paddingLeft: 30,
//   },
// });


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '../contexts/UserContext';
import { useSettings } from '../contexts/SettingsContext';
import { strings } from '../constants/strings';


export default function CustomDrawerContent() {
  const [notesOpen, setNotesOpen] = useState(false);
  const [tasksOpen, setTasksOpen] = useState(false);
  const router = useRouter();
  const { user } = useUser();
  const { language } = useSettings();


  const DrawerItem = ({ label, onPress, icon }: { label: string; onPress: () => void; icon?: string }) => (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      {icon && <Ionicons name={icon as any} size={20} style={styles.icon} />}
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        {/* Profile bölməsi */}
        <View style={styles.profileContainer}>
          {user?.profile?.avatar ? (
            <Image source={{ uri: user.profile.avatar }} style={styles.avatar} />
          ) : (
            <Ionicons name="person-circle-outline" size={60} color="#888" />
          )}
          <Text style={styles.name}>
            {user?.profile?.firstName || user?.username}
          </Text>
          <Text style={styles.surname}>{user?.profile?.lastName || ''}</Text>
        </View>

        <DrawerItem label="Ana Səhifə" onPress={() => router.push('/home')} icon="home-outline" />

        {/* Tasks bölməsi */}
        <TouchableOpacity style={styles.item} onPress={() => setTasksOpen(!tasksOpen)}>
          <Ionicons name="checkmark-done-outline" size={20} style={styles.icon} />
          <Text style={styles.label}>Tapşırıqlar</Text>
        </TouchableOpacity>
        {tasksOpen && (
          <View style={styles.subMenu}>
            <DrawerItem label="Add Task" onPress={() => router.push('/(main)/task/screens/AddTaskScreen')} />
            <DrawerItem label="Task List" onPress={() => router.push('/(main)/task')} />
          </View>
        )}

        {/* Notes bölməsi */}
        <TouchableOpacity style={styles.item} onPress={() => setNotesOpen(!notesOpen)}>
          <Ionicons name="create-outline" size={20} style={styles.icon} />
          <Text style={styles.label}>Qeydlər</Text>
        </TouchableOpacity>
        {notesOpen && (
          <View style={styles.subMenu}>
            <DrawerItem label="Add Note" onPress={() => router.push('/(main)/notes/screens/AddNoteScreen')} />
            <DrawerItem label="Notifications" onPress={() => router.push('/(main)/notes/screens/NotificationScreen')} />
          </View>
        )}

        <DrawerItem label="Hava Proqnozu" onPress={() => router.push('/weather/screens/WeatherScreen')} icon="cloud-outline" />
        <DrawerItem label="Xəbərlər" onPress={() => router.push('/news')} icon="newspaper-outline" />
        <DrawerItem label="Profil" onPress={() => router.push('/profile/ProfileScreen')} icon="person-outline" />
        <DrawerItem label={strings[language].settings} onPress={() => router.push('/settings/SettingsScreen')} icon="settings-outline" />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profileContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  surname: {
    fontSize: 14,
    color: '#555',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  icon: {
    marginRight: 10,
  },
  label: {
    fontSize: 16,
  },
  subMenu: {
    paddingLeft: 30,
  },
});
