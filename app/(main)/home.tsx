import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { useUser } from '../../contexts/UserContext';
import { useSettings } from '../../contexts/SettingsContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { strings } from '../../constants/strings';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

type ModuleRoute = 
  | '/(main)/screens/task/TaskListScreen'
  | '/(main)/screens/notes/NotesListScreen'
  | '/(main)/screens/weather/WeatherScreen'
  | '/(main)/screens/news/NewListScreen';

type IoniconName = 'checkmark-done-outline' | 'create-outline' | 'cloud-outline' | 'newspaper-outline';

const modules: { titleKey: keyof typeof strings['az']; route: ModuleRoute; icon: IoniconName }[] = [
  { titleKey: 'tasks', route: '/(main)/screens/task/TaskListScreen', icon: 'checkmark-done-outline' },
  { titleKey: 'notes', route: '/(main)/screens/notes/NotesListScreen', icon: 'create-outline' },
  { titleKey: 'weather', route: '/(main)/screens/weather/WeatherScreen', icon: 'cloud-outline' },
  { titleKey: 'news', route: '/(main)/screens/news/NewListScreen', icon: 'newspaper-outline' },
];

export default function Home() {
  const { user, logout } = useUser();
  const { isDarkTheme, language } = useSettings();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) router.replace('/(auth)');
  }, [user]);

  if (!user) return null;

  const dynamicColors = {
    primary: '#3B82F6',
    dark: isDarkTheme ? '#fff' : '#1E293B',
    light: isDarkTheme ? '#94A3B8' : '#94A3B8',
    background: isDarkTheme ? '#121212' : '#F0F4FF',
    cardBackground: isDarkTheme ? '#1E293B' : '#FFFFFF',
  };

const handleLogout = () => {
 
  Alert.alert(
    strings[language].confirmLogout || "Çıxmaq istədiyinizə əminsiniz?",
    "",
    [
      {
        text: strings[language].cancel || "Xeyr",
        style: "cancel",
      },
      {
        text: strings[language].logout || "Bəli",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace('/(auth)');
        },
      },
    ]
  );
};


  return (
    <View style={[styles.container, { backgroundColor: dynamicColors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: dynamicColors.dark }]}>
          {strings[language].welcome}, {user.username} 👋
        </Text>
       <TouchableOpacity onPress={handleLogout}>
  <Ionicons name="log-out-outline" size={28} color={dynamicColors.dark} />
</TouchableOpacity>

      </View>

      <Text style={[styles.subtitle, { color: dynamicColors.light }]}>
        {strings[language].dailyManagement}
      </Text>

      <View style={styles.cardsContainer}>
        {modules.map(mod => (
          <TouchableOpacity
            key={mod.route}
            style={[styles.card, { backgroundColor: dynamicColors.cardBackground }]}
            activeOpacity={0.85}
            onPress={() => router.push(mod.route as any)}
          >
            <Ionicons name={mod.icon} size={36} color={dynamicColors.primary} />
            <Text style={[styles.cardTitle, { color: dynamicColors.dark }]}>
              {strings[language][mod.titleKey]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  greeting: { fontSize: 26, fontWeight: '700' },
  subtitle: { fontSize: 17, marginBottom: 25 },
  cardsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: CARD_WIDTH, height: CARD_WIDTH, borderRadius: 20, marginBottom: 20, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 8 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginTop: 12 },
});
