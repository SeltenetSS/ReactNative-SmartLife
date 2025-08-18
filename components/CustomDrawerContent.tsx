// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useUser } from '../contexts/UserContext';
// import { useSettings } from '../contexts/SettingsContext';
// import { strings } from '../constants/strings';

// export default function CustomDrawerContent() {
//   const [notesOpen, setNotesOpen] = useState(false);
//   const [tasksOpen, setTasksOpen] = useState(false);
//   const router = useRouter();
//   const { user } = useUser();
//   const { language } = useSettings();
//   const t = strings[language];

//   const DrawerItem = ({ label, onPress, icon }: { label: string; onPress: () => void; icon?: string }) => (
//     <TouchableOpacity style={styles.item} onPress={onPress}>
//       {icon && <Ionicons name={icon as any} size={20} style={styles.icon} />}
//       <Text style={styles.label}>{label}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ScrollView>
  
//         <View style={styles.profileContainer}>
//           {user?.profile?.avatar ? (
//             <Image source={{ uri: user.profile.avatar }} style={styles.avatar} />
//           ) : (
//             <Ionicons name="person-circle-outline" size={60} color="#888" />
//           )}
//           <Text style={styles.name}>{user?.profile?.firstName || user?.username}</Text>
//           <Text style={styles.surname}>{user?.profile?.lastName || ''}</Text>
//         </View>

//         <DrawerItem label={t.home} onPress={() => router.push('/home')} icon="home-outline" />

//         <TouchableOpacity style={styles.item} onPress={() => setTasksOpen(!tasksOpen)}>
//           <Ionicons name="checkmark-done-outline" size={20} style={styles.icon} />
//           <Text style={styles.label}>{t.tasks}</Text>
//         </TouchableOpacity>
//         {tasksOpen && (
//           <View style={styles.subMenu}>
//             <DrawerItem label={t.addTask} onPress={() => router.push('/(main)/screens/task/AddTaskScreen')} />
//             <DrawerItem label={t.tasks} onPress={() => router.push('/(main)/screens/task/TaskListScreen')} />
//           </View>
//         )}

//         <TouchableOpacity style={styles.item} onPress={() => setNotesOpen(!notesOpen)}>
//           <Ionicons name="create-outline" size={20} style={styles.icon} />
//           <Text style={styles.label}>{t.notes}</Text>
//         </TouchableOpacity>
//         {notesOpen && (
//           <View style={styles.subMenu}>
//             <DrawerItem label={t.addNote} onPress={() => router.push('/(main)/screens/notes/AddNoteScreen')} />
//             <DrawerItem label={t.notifications} onPress={() => router.push('/(main)/screens/notes/NotificationScreen')} />
//           </View>
//         )}

//         <DrawerItem label={t.weather} onPress={() => router.push('/screens/weather/WeatherScreen')} icon="cloud-outline" />
//         <DrawerItem label={t.news} onPress={() => router.push('/screens/news/NewListScreen')} icon="newspaper-outline" />
//         <DrawerItem label={t.profile} onPress={() => router.push('/screens/profile/ProfileScreen')} icon="person-outline" />
//         <DrawerItem label={t.settings} onPress={() => router.push('/screens/settings/SettingsScreen')} icon="settings-outline" />

//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   profileContainer: {
//     alignItems: 'center',
//     marginVertical: 20,
//   },
//   avatar: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     marginBottom: 10,
//   },
//   name: {
//     fontWeight: 'bold',
//     fontSize: 18,
//   },
//   surname: {
//     fontSize: 14,
//     color: '#555',
//   },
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
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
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
  const { isDarkTheme, language } = useSettings();
  const t = strings[language];

  // Dinamik rəng paleti
  const COLORS = {
    primary: '#3B82F6',
    dark: isDarkTheme ? '#F0F4FF' : '#1E293B',
    light: isDarkTheme ? '#1E293B' : '#94A3B8',
    background: isDarkTheme ? '#121212' : '#F0F4FF',
    white: '#FFF',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
  };

  const DrawerItem = ({ label, onPress, icon, color }: { label: string; onPress: () => void; icon?: string; color?: string }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        { backgroundColor: pressed ? COLORS.light + '33' : 'transparent' },
      ]}
    >
      {icon && <Ionicons name={icon as any} size={26} color={color || COLORS.dark} style={styles.icon} />}
      <Text style={[styles.label, { color: COLORS.dark }]}>{label}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: COLORS.background }]}>
      <ScrollView>
        {/* Profil */}
        <View style={[styles.profileContainer, { borderBottomColor: COLORS.light }]}>
          {user?.profile?.avatar ? (
            <Image source={{ uri: user.profile.avatar }} style={styles.avatar} />
          ) : (
            <Ionicons name="person-circle-outline" size={80} color={COLORS.light} />
          )}
          <Text style={[styles.name, { color: COLORS.dark }]}>{user?.profile?.firstName || user?.username}</Text>
          <Text style={[styles.surname, { color: COLORS.light }]}>{user?.profile?.lastName || ''}</Text>
        </View>

        {/* Menu items */}
        <DrawerItem label={t.home} onPress={() => router.push('/home')} icon="home-outline" color={COLORS.primary} />

        <Pressable style={styles.item} onPress={() => setTasksOpen(!tasksOpen)}>
          <Ionicons name="checkmark-done-outline" size={26} color={COLORS.success} style={styles.icon} />
          <Text style={[styles.label, { color: COLORS.dark }]}>{t.tasks}</Text>
        </Pressable>
        {tasksOpen && (
          <View style={styles.subMenu}>
            <DrawerItem label={t.addTask} onPress={() => router.push('/(main)/screens/task/AddTaskScreen')} color={COLORS.success} />
            <DrawerItem label={t.tasks} onPress={() => router.push('/(main)/screens/task/TaskListScreen')} color={COLORS.success} />
          </View>
        )}

        <Pressable style={styles.item} onPress={() => setNotesOpen(!notesOpen)}>
          <Ionicons name="create-outline" size={26} color={COLORS.warning} style={styles.icon} />
          <Text style={[styles.label, { color: COLORS.dark }]}>{t.notes}</Text>
        </Pressable>
        {notesOpen && (
          <View style={styles.subMenu}>
            <DrawerItem label={t.addNote} onPress={() => router.push('/(main)/screens/notes/AddNoteScreen')} color={COLORS.warning} />
            <DrawerItem label={t.notifications} onPress={() => router.push('/(main)/screens/notes/NotificationScreen')} color={COLORS.warning} />
          </View>
        )}

        <DrawerItem label={t.weather} onPress={() => router.push('/screens/weather/WeatherScreen')} icon="cloud-outline" color={COLORS.primary} />
        <DrawerItem label={t.news} onPress={() => router.push('/screens/news/NewListScreen')} icon="newspaper-outline" color={COLORS.dark} />
        <DrawerItem label={t.profile} onPress={() => router.push('/screens/profile/ProfileScreen')} icon="person-outline" color={COLORS.primary} />
        <DrawerItem label={t.settings} onPress={() => router.push('/screens/settings/SettingsScreen')} icon="settings-outline" color={COLORS.dark} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileContainer: {
    alignItems: 'center',
    marginVertical: 20,
    borderBottomWidth: 1,
    paddingBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  surname: {
    fontSize: 14,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginHorizontal: 10,
    marginVertical: 4,
  },
  icon: {
    marginRight: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
  subMenu: {
    paddingLeft: 40,
  },
});
