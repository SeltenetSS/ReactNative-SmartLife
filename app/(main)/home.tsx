import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useUser } from '../../contexts/UserContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

const COLORS = {
  primary: '#3B82F6',
  dark: '#1E293B',
  light: '#94A3B8',
  background: '#F0F4FF',
};

// Burada router-in qəbul etdiyi route-lar və icon-lar union tipi kimi verilir:
type ModuleRoute = 
  | '/(main)/task'
  | '/(main)/notes/screens/NotesListScreen'
  | '/(main)/weather/screens/WeatherScreen'
  | '/(main)/news';

type IoniconName = 
  | 'checkmark-done-outline' 
  | 'create-outline' 
  | 'cloud-outline' 
  | 'newspaper-outline';

const modules: { title: string; route: ModuleRoute; icon: IoniconName }[] = [
  { title: 'Tapşırıqlar', route: '/(main)/task', icon: 'checkmark-done-outline' },
  { title: 'Qeydlər', route: '/(main)/notes/screens/NotesListScreen', icon: 'create-outline' },
  { title: 'Hava', route: '/(main)/weather/screens/WeatherScreen', icon: 'cloud-outline' },
  { title: 'Xəbərlər', route: '/(main)/news', icon: 'newspaper-outline' },
];

export default function Home() {
  const { user, logout } = useUser();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) {
      router.replace('/(auth)');
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    router.replace('/(auth)');
  };

  if (!user) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Salam, {user.username} 👋</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={28} color={COLORS.dark} />
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Gündəlik həyatını idarə et</Text>

      <View style={styles.cardsContainer}>
        {modules.map((mod) => (
          <TouchableOpacity
            key={mod.route}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => router.push(mod.route as any) }
          >
            <Ionicons name={mod.icon} size={36} color={COLORS.primary} />
            <Text style={styles.cardTitle}>{mod.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.dark,
  },
  subtitle: {
    fontSize: 17,
    color: COLORS.light,
    marginBottom: 25,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH,
    borderRadius: 20,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 12,
  },
});
